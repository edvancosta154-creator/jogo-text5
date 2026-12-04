/* ========== NOVAS RAÇAS ========== */
RACES.anao = {
    id: 'anao', name: 'Anão', icon: '⛏️',
    abilityName: 'Pele de Pedra', abilityIcon: '🪨',
    cooldown: 9000, duration: 3500, stompRadius: 95, stompDamage: 60,
    desc: 'Pele de Pedra: Pisa o chão causando dano em área e fica 3.5s com -60% de dano recebido.',
    mechanic: 'Resistência e controle de proximidade.',
    color: '#b7950b'
};
RACES.orc = {
    id: 'orc', name: 'Orc', icon: '👹',
    abilityName: 'Fúria Selvagem', abilityIcon: '💢',
    cooldown: 10000, duration: 5000,
    desc: 'Fúria Selvagem: Por 5s ganha +40% de dano, +35% velocidade de ataque e +20% velocidade de movimento.',
    mechanic: 'Explosão de poder ofensivo.',
    color: '#27ae60'
};
RACES.anjo = {
    id: 'anjo', name: 'Anjo', icon: '👼',
    abilityName: 'Luz Divina', abilityIcon: '✨',
    cooldown: 8500, radius: 125, damage: 90, healPct: 0.25,
    desc: 'Luz Divina: Explosão sagrada que fere inimigos próximos e cura 25% da vida máxima.',
    mechanic: 'Cura e dano sagrado em área.',
    color: '#f9e79f'
};
RACES.morto = {
    id: 'morto', name: 'Morto-vivo', icon: '💀',
    abilityName: 'Ossos Eternos', abilityIcon: '🦴',
    cooldown: 11000, duration: 8000, count: 3,
    desc: 'Ossos Eternos: Ergue 3 esqueletos aliados que lutam por 8s.',
    mechanic: 'Invocação de aliados temporários.',
    color: '#58d68d'
};

/* ========== NOVAS CLASSES ========== */
CLASSES.paladino   = { name: 'Paladino',   icon: '⚜️', type: 'paladino',   maxHp: 210, maxMana: 70,  damage: 34, speed: 3.0, manaCost: 5,  cooldown: 320, dashCd: 1300 };
CLASSES.necromante = { name: 'Necromante', icon: '☠️', type: 'necromante', maxHp: 100, maxMana: 125, damage: 48, speed: 3.3, manaCost: 12, cooldown: 360, dashCd: 1400 };
CLASSES.monge      = { name: 'Monge',      icon: '🥋', type: 'monge',      maxHp: 135, maxMana: 90,  damage: 20, speed: 4.6, manaCost: 3,  cooldown: 85,  dashCd: 850 };
CLASSES.berserker  = { name: 'Berserker',  icon: '🪓', type: 'berserker',  maxHp: 170, maxMana: 50,  damage: 44, speed: 3.6, manaCost: 6,  cooldown: 300, dashCd: 1100 };

/* ========== FUNÇÕES AUXILIARES ========== */
function damageArea(x, y, radius, dmg, knock = 6, isCrit = false, bossMult = 1, fromPlayer = false) {
    let hits = 0;
    const snapshot = [...enemies];
    for (let i = 0; i < snapshot.length; i++) {
        const e = snapshot[i];
        if (!e || e.isDead) continue;
        if (Math.hypot(e.x - x, e.y - y) < radius + e.radius) {
            e.takeDamage(dmg, Math.atan2(e.y - y, e.x - x), knock, isCrit, fromPlayer);
            hits++;
        }
    }
    if (activeBoss && Math.hypot(activeBoss.x - x, activeBoss.y - y) < radius + activeBoss.radius) {
        activeBoss.takeDamage(dmg * bossMult, Math.atan2(activeBoss.y - y, activeBoss.x - x), 2, isCrit);
        hits++;
    }
    return hits;
}

function summonBones(count, lifeMs = 8000, power = 1) {
    if (!player) return;
    for (let i = 0; i < count; i++) {
        if (shadowMinions.filter(m => m.isBone).length >= 8) break;
        shadowMinions.push(new BoneMinion(player.x, player.y, i, lifeMs, power));
    }
    audio.playSpecial();
    shockwaveEffects.push(new ShockwaveEffect(player.x, player.y, 70, '#58d68d', 3.5));
}

function applySpecialHUD(spBar, spLabel, spText, specialBtn, specialBtnLabel, lbl, col, grad, isActive, timer, maxT, charge) {
    spLabel.innerText = lbl;
    spLabel.style.color = col;
    spBar.style.background = grad;
    if (isActive) {
        spBar.style.width = `${(timer / maxT) * 100}%`;
        spText.innerText = `${Math.ceil(timer)}s`;
        specialBtnLabel.innerText = `${Math.ceil(timer)}s`;
        specialBtn.classList.remove('charged');
    } else {
        spBar.style.width = `${charge}%`;
        spText.innerText = `${Math.round(charge)}%`;
        specialBtnLabel.innerText = `${Math.round(charge)}%`;
        specialBtn.classList.toggle('charged', charge >= 100);
    }
}

/* ========== ESQUELETO ALIADO (Morto-vivo / Necromante) ========== */
class BoneMinion {
    constructor(x, y, index, lifeMs = 8000, power = 1) {
        const a = (Math.PI * 2 / 3) * index + Math.random();
        this.x = x + Math.cos(a) * 40;
        this.y = y + Math.sin(a) * 40;
        this.maxHp = 90;
        this.hp = 90;
        this.damage = 20 * power;
        this.speed = 3.4;
        this.radius = 13;
        this.lastAttack = 0;
        this.cooldown = 520;
        this.lifeMs = lifeMs;
        this.isBone = true;
    }
    remove() {
        const idx = shadowMinions.indexOf(this);
        if (idx > -1) shadowMinions.splice(idx, 1);
        if (particleEffects.length < 35) {
            for (let i = 0; i < 4; i++) particleEffects.push(new Particle(this.x, this.y, '#d5dbdb', 2.5, 2, 12));
        }
    }
    takeDamage(amount) {
        this.hp -= amount;
        damageTexts.push(new DamageText(this.x, this.y - 10, Math.round(amount), '#d5dbdb', 11));
        if (this.hp <= 0) this.remove();
    }
    update(dt) {
        this.lifeMs -= dt * 16.667;
        if (this.lifeMs <= 0) { this.remove(); return; }
        const target = findNearestEnemy(this.x, this.y);
        if (target) {
            const dist = Math.hypot(target.x - this.x, target.y - this.y);
            const angle = Math.atan2(target.y - this.y, target.x - this.x);
            if (dist > target.radius + this.radius + 6) {
                this.x += Math.cos(angle) * this.speed * dt;
                this.y += Math.sin(angle) * this.speed * dt;
            } else {
                const now = getGameTime();
                if (now - this.lastAttack > this.cooldown) {
                    this.lastAttack = now;
                    target.takeDamage(this.damage * (player ? player.damageBoost : 1), angle, 5);
                    slashVisuals.push(new SlashEffect(this.x, this.y, angle, 55, '#d5dbdb'));
                }
            }
        } else if (player && Math.hypot(player.x - this.x, player.y - this.y) > 60) {
            const a = Math.atan2(player.y - this.y, player.x - this.x);
            this.x += Math.cos(a) * this.speed * dt;
            this.y += Math.sin(a) * this.speed * dt;
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.globalAlpha = Math.min(1, this.lifeMs / 1000);
        ctx.fillStyle = '#34495e';
        ctx.fillRect(-12, -this.radius - 8, 24, 3);
        ctx.fillStyle = '#ecf0f1';
        ctx.fillRect(-12, -this.radius - 8, Math.max(0, this.hp / this.maxHp) * 24, 3);
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#d5dbdb';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#58d68d';
        ctx.stroke();
        ctx.fillStyle = '#1b2631';
        ctx.fillRect(-6, -4, 4, 4);
        ctx.fillRect(2, -4, 4, 4);
        ctx.fillRect(-4, 4, 8, 2);
        ctx.restore();
    }
}
