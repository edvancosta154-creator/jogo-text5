/**
 * RPG 2D - Arena dos Campeões (Mobile Optimized Edition)
 * Versão com Chefões Épicos de Final de Onda e Chapéus com Habilidades Especiais & VFX
 */

/* ----------------------------------------------------
   SISTEMA DE ÁUDIO PROCEDURAL (OTIMIZADO PARA MOBILE)
---------------------------------------------------- */
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.masterGain = null;
    }

    init() {
        if (!this.ctx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                this.ctx = new AudioContextClass();
                this.masterGain = this.ctx.createGain();
                this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
                this.masterGain.connect(this.ctx.destination);
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    playSlash() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(360, now);
            osc.frequency.exponentialRampToValueAtTime(70, now + 0.12);
            gain.gain.setValueAtTime(0.24, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.12);
        } catch(e) {}
    }

    playShoot() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(650, now);
            osc.frequency.exponentialRampToValueAtTime(180, now + 0.09);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.09);
        } catch(e) {}
    }

    playHit() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(35, now + 0.1);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.1);
        } catch(e) {}
    }

    playCrit() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc1 = this.ctx.createOscillator();
            const osc2 = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc1.type = 'triangle';
            osc2.type = 'sine';
            osc1.frequency.setValueAtTime(440, now);
            osc1.frequency.exponentialRampToValueAtTime(880, now + 0.1);
            osc2.frequency.setValueAtTime(880, now);
            osc2.frequency.exponentialRampToValueAtTime(1760, now + 0.1);
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.masterGain);
            osc1.start(now); osc1.stop(now + 0.2);
            osc2.start(now); osc2.stop(now + 0.2);
        } catch(e) {}
    }

    playCoin() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(987, now);
            osc.frequency.setValueAtTime(1318, now + 0.06);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.22);
        } catch(e) {}
    }

    playSpecial() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const notes = [440, 554, 659, 880, 1108];
            notes.forEach((freq, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, now + i * 0.05);
                gain.gain.setValueAtTime(0.2, now + i * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.05 + 0.35);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + i * 0.05);
                osc.stop(now + i * 0.05 + 0.35);
            });
        } catch(e) {}
    }

    playVampireRoar() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.16);
            osc.frequency.exponentialRampToValueAtTime(70, now + 0.45);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.45);
        } catch(e) {}
    }

    playDash() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.12);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.12);
        } catch(e) {}
    }

    playLevelUp() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const chords = [523.25, 659.25, 783.99, 1046.50];
            chords.forEach((freq, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + i * 0.08);
                gain.gain.setValueAtTime(0.26, now + i * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.6);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + i * 0.08);
                osc.stop(now + i * 0.08 + 0.6);
            });
        } catch(e) {}
    }

    playCardSelect() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.25);
        } catch(e) {}
    }

    playExplosion() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(120, now);
            osc.frequency.exponentialRampToValueAtTime(20, now + 0.25);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.25);
        } catch(e) {}
    }

    playBossAlert() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(110, now);
            osc.frequency.linearRampToValueAtTime(330, now + 0.28);
            osc.frequency.linearRampToValueAtTime(110, now + 0.55);
            gain.gain.setValueAtTime(0.35, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.6);
        } catch(e) {}
    }

    playBossSlam() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(90, now);
            osc.frequency.exponentialRampToValueAtTime(25, now + 0.35);
            gain.gain.setValueAtTime(0.4, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.35);
        } catch(e) {}
    }

    playHolyChime() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const freqs = [587.33, 880, 1174.66, 1760];
            freqs.forEach((f, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(f, now + i * 0.05);
                gain.gain.setValueAtTime(0.22, now + i * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.05 + 0.5);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + i * 0.05);
                osc.stop(now + i * 0.05 + 0.5);
            });
        } catch(e) {}
    }

    playGameOver() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const notes = [440, 415, 392, 349];
            notes.forEach((freq, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + i * 0.14);
                gain.gain.setValueAtTime(0.24, now + i * 0.14);
                gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.14 + 0.45);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + i * 0.14);
                osc.stop(now + i * 0.14 + 0.45);
            });
        } catch(e) {}
    }

    playParryPrime() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.18);
        } catch(e) {}
    }

    playParrySuccess() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc1 = this.ctx.createOscillator();
            const gain1 = this.ctx.createGain();
            osc1.type = 'sawtooth';
            osc1.frequency.setValueAtTime(1200, now);
            osc1.frequency.exponentialRampToValueAtTime(320, now + 0.25);
            gain1.gain.setValueAtTime(0.35, now);
            gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc1.connect(gain1);
            gain1.connect(this.masterGain);
            osc1.start(now);
            osc1.stop(now + 0.25);

            const osc2 = this.ctx.createOscillator();
            const gain2 = this.ctx.createGain();
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(350, now);
            osc2.frequency.exponentialRampToValueAtTime(90, now + 0.35);
            gain2.gain.setValueAtTime(0.35, now);
            gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
            osc2.connect(gain2);
            gain2.connect(this.masterGain);
            osc2.start(now);
            osc2.stop(now + 0.35);
        } catch(e) {}
    }

    playArcanePrison() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const freqs = [392, 523, 659, 784, 1046];
            freqs.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.04);
                gain.gain.setValueAtTime(0.18, now + idx * 0.04);
                gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.04 + 0.35);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + idx * 0.04);
                osc.stop(now + idx * 0.04 + 0.35);
            });
        } catch(e) {}
    }

    playShadowStep() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.exponentialRampToValueAtTime(45, now + 0.16);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.16);
        } catch(e) {}
    }

    playHellRiftOpen() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(90, now);
            osc.frequency.linearRampToValueAtTime(130, now + 0.2);
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.3);
        } catch(e) {}
    }

    playHellRiftExplode() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(120, now);
            osc.frequency.exponentialRampToValueAtTime(30, now + 0.45);
            gain.gain.setValueAtTime(0.45, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.45);
        } catch(e) {}
    }

    playDivineJudgment() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const freqs = [523.25, 783.99, 1046.5, 1567.98];
            freqs.forEach((f, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(f, now + i * 0.03);
                gain.gain.setValueAtTime(0.24, now + i * 0.03);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + i * 0.03);
                osc.stop(now + 0.55);
            });
        } catch(e) {}
    }

    playEmpPulse() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(950, now);
            osc.frequency.exponentialRampToValueAtTime(75, now + 0.35);
            gain.gain.setValueAtTime(0.32, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.35);
        } catch(e) {}
    }

    playDragonRoar() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(280, now);
            osc.frequency.exponentialRampToValueAtTime(720, now + 0.14);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.42);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.42);
        } catch(e) {}
    }

    playNecroSummon() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const freqs = [196, 233.08, 293.66, 392];
            freqs.forEach((f, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, now + i * 0.05);
                gain.gain.setValueAtTime(0.22, now + i * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.05 + 0.45);
                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(now + i * 0.05);
                osc.stop(now + i * 0.05 + 0.45);
            });
        } catch(e) {}
    }

    playPaladinShield() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(330, now);
            osc.frequency.exponentialRampToValueAtTime(660, now + 0.22);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.35);
        } catch(e) {}
    }

    playCutsceneImpact() {
        if (!this.enabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const sub = this.ctx.createOscillator();
            const subGain = this.ctx.createGain();
            sub.type = 'sine';
            sub.frequency.setValueAtTime(160, now);
            sub.frequency.exponentialRampToValueAtTime(38, now + 0.32);
            subGain.gain.setValueAtTime(0.36, now);
            subGain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);
            sub.connect(subGain);
            subGain.connect(this.masterGain);
            sub.start(now);
            sub.stop(now + 0.32);

            const chime = this.ctx.createOscillator();
            const chimeGain = this.ctx.createGain();
            chime.type = 'triangle';
            chime.frequency.setValueAtTime(880, now);
            chime.frequency.exponentialRampToValueAtTime(1320, now + 0.16);
            chimeGain.gain.setValueAtTime(0.18, now);
            chimeGain.gain.exponentialRampToValueAtTime(0.01, now + 0.24);
            chime.connect(chimeGain);
            chimeGain.connect(this.masterGain);
            chime.start(now);
            chime.stop(now + 0.24);
        } catch(e) {}
    }
}

const audio = new SoundEngine();

function triggerHaptic(pattern = 10) {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
        try { navigator.vibrate(pattern); } catch(e) {}
    }
}

function isFullscreenSupported() {
    if (typeof document === 'undefined') return false;
    const elem = document.documentElement;
    return !!(elem && (elem.requestFullscreen || elem.webkitRequestFullscreen));
}

function updateFullscreenButtonsVisibility() {
    if (typeof document === 'undefined') return;
    if (!isFullscreenSupported()) {
        ['lobby-fullscreen-btn', 'pause-fullscreen-btn', 'hud-fullscreen-btn'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) btn.classList.add('hidden');
        });
    }
}

let toastTimeout = null;
function showToast(message, durationMs = 2400) {
    if (typeof document === 'undefined') return;
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.innerText = message;
    toast.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toastTimeout = null;
    }, durationMs);
}

function toggleFullscreen() {
    if (!isFullscreenSupported()) {
        showToast("Tela cheia não suportada neste navegador.");
        return;
    }
    try {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
            const elem = document.documentElement;
            if (elem.requestFullscreen) elem.requestFullscreen().catch(() => {});
            else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
        } else {
            if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
    } catch(e) {}
}

/* ----------------------------------------------------
   CATÁLOGO DE CHAPÉUS COM PODERES E EFEITOS ESPECIAIS
---------------------------------------------------- */
const SHOP_HATS = [
    { 
        id: 'hat_none', 
        name: 'Nenhum Chapéu', 
        price: 0, 
        rarity: 'common', 
        icon: '❌', 
        desc: 'Estilo clássico e puro, sem alterações de atributos.', 
        perkShort: 'Sem bônus',
        perkDesc: 'Apenas a coragem e habilidade pura do seu herói na arena.',
        type: 'none' 
    },
    { 
        id: 'hat_bandana', 
        name: 'Bandana Shinobi', 
        price: 60, 
        rarity: 'common', 
        icon: '🔴', 
        desc: 'Faixa de guerreiro ninja com rastro de vento veloz.', 
        perkShort: '🏃 Vel +20% & Dash -35% CD',
        perkDesc: '+20% de Velocidade de Movimento e a recarga da Esquiva (Dash) é 35% mais rápida.',
        type: 'bandana', 
        color: '#e74c3c' 
    },
    { 
        id: 'hat_cowboy', 
        name: 'Chapéu do Velho Oeste', 
        price: 110, 
        rarity: 'common', 
        icon: '🤠', 
        desc: 'Chapéu de couro de pistoleiro experiente.', 
        perkShort: '🎯 Crítico +25% & Dano Crítico',
        perkDesc: '+25% de Chance de Acerto Crítico e o dano crítico aumenta de 200% para 250%.',
        type: 'cowboy', 
        color: '#8d6e63' 
    },
    { 
        id: 'hat_hood', 
        name: 'Capuz das Sombras', 
        price: 180, 
        rarity: 'rare', 
        icon: '👤', 
        desc: 'Oculta o herói em névoa negra e olhos espectrais.', 
        perkShort: '👤 Dash Furtivo & Golpe Fatal',
        perkDesc: 'Ao usar o Dash, fica intangível por 1.2s e o próximo golpe causa +150% de dano mortal.',
        type: 'hood', 
        color: '#2c3e50' 
    },
    { 
        id: 'hat_mage', 
        name: 'Chapéu Arcano Estelar', 
        price: 260, 
        rarity: 'rare', 
        icon: '🎩', 
        desc: 'Chapéu de bruxo imbuído com anéis cósmicos.', 
        perkShort: '🔮 Mana x2.5 & Orbes Estelares',
        perkDesc: '+60 Max MP, regeneração de Mana dobrada e dispara periodicamente 2 orbes teleguiados nos inimigos.',
        type: 'wizard', 
        color: '#6c5ce7' 
    },
    { 
        id: 'hat_pirate', 
        name: 'Bicórnio dos 7 Mares', 
        price: 340, 
        rarity: 'rare', 
        icon: '🏴‍☠️', 
        desc: 'Chapéu de capitão pirata com caveira dourada.', 
        perkShort: '🪙 +80% Ouro & Canhão Fantasma',
        perkDesc: '+80% de Moedas coletadas e a cada 5s dispara uma bala de canhão fantasma que explode em área.',
        type: 'pirate', 
        color: '#1e272e' 
    },
    { 
        id: 'hat_viking', 
        name: 'Elmo Nórdico de Valhala', 
        price: 450, 
        rarity: 'epic', 
        icon: '🪖', 
        desc: 'Elmo de ferro forjado envolto em runas gélidas.', 
        perkShort: '🛡️ +60 HP & Fúria Nórdica',
        perkDesc: '+60 Max HP, +20% Redução de Dano. Se a vida cair abaixo de 40%, ganha +50% de Dano e +30% Vel. Ataque.',
        type: 'viking', 
        color: '#7f8c8d' 
    },
    { 
        id: 'hat_cyber_visor', 
        name: 'Visor Cyber Neon 2077', 
        price: 600, 
        rarity: 'epic', 
        icon: '🥽', 
        desc: 'Scanner holográfico com mira laser em tempo real.', 
        perkShort: '🥽 Laser Tático & +30% Dano',
        perkDesc: 'Projeta um feixe de mira laser cibernética no monstro mais próximo, +30% Dano e ataques atordoam brevemente.',
        type: 'visor', 
        color: '#00cec9' 
    },
    { 
        id: 'hat_samurai', 
        name: 'Kabuto do Samurai Supremo', 
        price: 750, 
        rarity: 'epic', 
        icon: '👹', 
        desc: 'Elmo com meia-lua dourada e lâminas de vento.', 
        perkShort: '⚔️ Contra-Ataque Tempestuoso',
        perkDesc: 'Ao receber qualquer dano de monstro, contra-ataca instantaneamente com um corte circular de vento de 360° em área.',
        type: 'samurai', 
        color: '#b33939' 
    },
    { 
        id: 'hat_demon', 
        name: 'Chifres do Lorde Demoníaco', 
        price: 900, 
        rarity: 'legend', 
        icon: '🔥', 
        desc: 'Chifres ardentes que soltam brasas incandescentes.', 
        perkShort: '🔥 Aura Infernal 35 DPS & +35% Dmg',
        perkDesc: 'Aura contínua de fogo: queima todos os monstros ao seu redor causando 35 de dano por segundo e +35% Dano base.',
        type: 'demon', 
        color: '#c0392b' 
    },
    { 
        id: 'hat_halo', 
        name: 'Auréola Celestial Divina', 
        price: 1100, 
        rarity: 'legend', 
        icon: '👼', 
        desc: 'Anel sagrado dourado flutuante com centelhas celestes.', 
        perkShort: '👼 Ressurreição Sagrada 1x',
        perkDesc: 'Se o herói sofrer dano fatal, ressuscita instantaneamente 1x por partida com 70% de vida e 3s de invulnerabilidade!',
        type: 'halo', 
        color: '#f1c40f' 
    },
    { 
        id: 'hat_crown', 
        name: 'Coroa Imperial de Ouro', 
        price: 1400, 
        rarity: 'legend', 
        icon: '👑', 
        desc: 'Cravejada de gemas reais e envolta em aura de glória.', 
        perkShort: '👑 Majestade Real & Raio Divino',
        perkDesc: '+40% HP, +40% Dano, +100% Moedas. A cada 4s um raio sagrado atinge o inimigo mais forte e gera ouro livre.',
        type: 'crown', 
        color: '#f1c40f' 
    }
];

/* ----------------------------------------------------
   CARTAS DE MELHORIA (ROGUELIKE UPGRADES)
---------------------------------------------------- */
const UPGRADE_CARDS_POOL = [
    {
        id: 'card_dmg',
        name: 'Força Titânica',
        icon: '⚔️',
        rarity: 'common',
        desc: 'Aumenta o dano de todos os seus golpes e disparos em +35%.',
        apply: (p) => { p.damageBoost += 0.35; }
    },
    {
        id: 'card_atk_speed',
        name: 'Fúria Veloz',
        icon: '⚡',
        rarity: 'common',
        desc: 'Aumenta a velocidade de ataque em +25% (reduz tempo de recarga).',
        apply: (p) => { p.attackSpeedBoost += 0.25; }
    },
    {
        id: 'card_max_hp',
        name: 'Constituição de Titã',
        icon: '❤️',
        rarity: 'common',
        desc: '+50 HP Máximo e recupera 60 HP imediatamente.',
        apply: (p) => {
            p.maxHp += 50;
            p.hp = Math.min(p.maxHp, p.hp + 60);
        }
    },
    {
        id: 'card_move_speed',
        name: 'Passo do Vento',
        icon: '💨',
        rarity: 'common',
        desc: 'Aumenta sua velocidade de corrida em +20%.',
        apply: (p) => { p.speedBoost += 0.20; }
    },
    {
        id: 'card_crit',
        name: 'Precisão Mortal',
        icon: '🎯',
        rarity: 'rare',
        desc: '+20% de Chance de Acerto Crítico.',
        apply: (p) => { p.critChance += 0.20; }
    },
    {
        id: 'card_lifesteal',
        name: 'Sede Vampírica',
        icon: '🩸',
        rarity: 'rare',
        desc: 'Recupera 5% da sua vida máxima a cada inimigo abatido.',
        apply: (p) => { p.lifestealPct += 0.05; }
    },
    {
        id: 'card_defense',
        name: 'Pele de Ferro',
        icon: '🛡️',
        rarity: 'rare',
        desc: 'Reduz em 20% todo o dano recebido de inimigos e chefes.',
        apply: (p) => { p.damageReduction += 0.20; }
    },
    {
        id: 'card_dash_cdr',
        name: 'Esquiva Relâmpago',
        icon: '⏱️',
        rarity: 'rare',
        desc: 'Reduz o tempo de recarga da Esquiva (Dash) em 35%.',
        apply: (p) => { p.dashCdrPct += 0.35; }
    },
    {
        id: 'card_magnet',
        name: 'Vórtice Magnético',
        icon: '🧲',
        rarity: 'rare',
        desc: 'Triplica o alcance de atração de moedas e poções.',
        apply: (p) => { p.magnetRangeMultiplier += 2.0; }
    },
    {
        id: 'card_mana_regen',
        name: 'Fonte Arcana',
        icon: '🔮',
        rarity: 'rare',
        desc: '+40 MP Máximo e dobra a regeneração contínua de Mana.',
        apply: (p) => {
            p.maxMana += 40;
            p.mana = Math.min(p.maxMana, p.mana + 40);
            p.manaRegenMultiplier += 1.0;
        }
    },
    {
        id: 'card_multishot',
        name: 'Eco de Ataque',
        icon: '🏹',
        rarity: 'epic',
        desc: 'Adiciona +1 projétil extra a cada disparo ou onda cortante.',
        apply: (p) => { p.extraProjectiles += 1; }
    },
    {
        id: 'card_corpse_explosion',
        name: 'Detonação Cadavérica',
        icon: '💥',
        rarity: 'epic',
        desc: 'Inimigos derrotados explodem causando 65 de dano em área.',
        apply: (p) => { p.corpseExplosionLevel += 1; }
    },
    {
        id: 'card_giant_area',
        name: 'Expansão Dimensional',
        icon: '🌪️',
        rarity: 'epic',
        desc: 'Aumenta em +35% a área de corte da espada e o tamanho dos projéteis.',
        apply: (p) => { p.areaMultiplier += 0.35; }
    },
    {
        id: 'card_midas',
        name: 'Toque de Midas',
        icon: '👑',
        rarity: 'legend',
        desc: 'Dobra o valor de todas as moedas coletadas (+100%).',
        apply: (p) => { p.coinMultiplier += 1.0; }
    }
];

/* ----------------------------------------------------
   DADOS DO JOGADOR (PERSISTÊNCIA)
---------------------------------------------------- */
const STORAGE_KEY = 'rpg_2d_mobile_save_v5';

let playerData = {
    coins: 100000,
    highScore: 0,
    totalKills: 0,
    selectedClass: 'guerreiro',
    selectedRace: 'humano',
    unlockedHats: ['hat_none'],
    equippedHat: 'hat_none',
    cutscenesEnabled: true
};

function loadSavedData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            playerData = Object.assign(playerData, JSON.parse(saved));
        } else {
            const oldSaved = localStorage.getItem('rpg_2d_save_data_v4');
            if (oldSaved) {
                playerData = Object.assign(playerData, JSON.parse(oldSaved));
            }
        }
    } catch(e) {
        console.warn("Erro ao carregar dados salvos:", e);
    }
    if (!playerData.selectedRace || !RACES[playerData.selectedRace]) playerData.selectedRace = 'humano';
    if (!playerData.selectedClass || !CLASSES[playerData.selectedClass]) playerData.selectedClass = 'guerreiro';
    if (!Array.isArray(playerData.unlockedHats)) playerData.unlockedHats = ['hat_none'];
    if (!playerData.unlockedHats.includes('hat_none')) playerData.unlockedHats.push('hat_none');
    if (!playerData.equippedHat || !SHOP_HATS.some(h => h.id === playerData.equippedHat)) {
        playerData.equippedHat = 'hat_none';
    }
    if (typeof playerData.cutscenesEnabled !== 'boolean') {
        playerData.cutscenesEnabled = true;
    }
    updateCurrencyDisplays();
}

function savePlayerData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(playerData));
    } catch(e) {
        console.warn("Erro ao salvar dados:", e);
    }
    updateCurrencyDisplays();
}

function updateCurrencyDisplays() {
    const lobbyEl = document.getElementById('lobby-coins');
    const shopEl = document.getElementById('shop-coins');
    const selectEl = document.getElementById('select-coins');
    const ingameEl = document.getElementById('ingame-coins');
    if (lobbyEl) lobbyEl.innerText = playerData.coins;
    if (shopEl) shopEl.innerText = playerData.coins;
    if (selectEl) selectEl.innerText = playerData.coins;
    if (ingameEl) ingameEl.innerText = playerData.coins;
}

/* ----------------------------------------------------
   CLASSES DE HERÓIS
---------------------------------------------------- */

/* ----------------------------------------------------
   SISTEMA DE RAÇAS COM HABILIDADES EXCLUSIVAS
   Mecânicas únicas de combate sem bônus passivos de stats
---------------------------------------------------- */
const RACES = {
    humano: {
        id: 'humano',
        name: 'Humano',
        icon: '🧑',
        abilityName: 'Contra-ataque',
        abilityIcon: '🛡️',
        cooldown: 5500, // 5.5s ao acertar o tempo
        missCooldown: 6500, // 6.5s de penalidade se errar o tempo
        parryWindow: 650, // 650ms de guarda
        retaliationRadius: 130,
        retaliationDmg: 140,
        desc: 'Adaptação de Combate: Entra em guarda por 0.65s. Se receber um golpe, bloqueia 100% do dano e desfere um contra-ataque devastador em 360°. Se errar o tempo, entra em recarga de 6.5s sem contra-atacar.',
        mechanic: 'Precisão e reação rápida contra ataques inimigos.',
        color: '#3498db'
    },
    elfo: {
        id: 'elfo',
        name: 'Elfo',
        icon: '🧝',
        abilityName: 'Prisão Arcana',
        abilityIcon: '🔮',
        cooldown: 7500, // 7.5s de recarga
        duration: 3200, // 3.2s de duração do selo
        rootDuration: 2200, // 2.2s de imobilização
        range: 220,
        radius: 95,
        desc: 'Magia Arcana: Conjura um selo rúnico mágico no chão. Inimigos na área ficam completamente imobilizados por até 2.2s, mas continuam vulneráveis a dano. Em chefões, reduz a velocidade em 65%.',
        mechanic: 'Controle de campo de batalha e aglomeração de monstros.',
        color: '#2ecc71'
    },
    vampiro: {
        id: 'vampiro',
        name: 'Vampiro',
        icon: '🧛',
        abilityName: 'Passo das Sombras',
        abilityIcon: '🦇',
        cooldown: 4500, // 4.5s de recarga
        blinkDist: 160,
        stealthDuration: 7, // ~120ms (sem invulnerabilidade prolongada)
        ambushRadius: 65,
        ambushDamage: 52,
        desc: 'Predação Sombria: Desaparece em névoa negra e ressurge instantaneamente a 160px à frente, desviando de golpes e surpreendendo monstros com dano de emboscada.',
        mechanic: 'Mobilidade agressiva, esquiva pontual e reposicionamento veloz.',
        color: '#ff1744'
    },
    demonio: {
        id: 'demonio',
        name: 'Demônio',
        icon: '👿',
        abilityName: 'Fenda Infernal',
        abilityIcon: '🔥',
        cooldown: 6000, // 6.0s de recarga
        telegraphDuration: 66, // 1.1s a 60fps (telegrafo para reação)
        radius: 105,
        damage: 135,
        desc: 'Poder Infernal: Rasga o chão com rachaduras incandescentes. Após 1.1s de aviso telegrafado, a fenda explode em chamas devastadoras, causando alto dano em área e interrompendo ações inimigas.',
        mechanic: 'Controle de zona por detonação retardada e interrupção.',
        color: '#e67e22'
    },
    celestial: {
        id: 'celestial',
        name: 'Celestial',
        icon: '😇',
        abilityName: 'Julgamento Divino',
        abilityIcon: '🌩️',
        cooldown: 7000, // 7.0s de recarga
        radius: 120,
        damage: 165,
        healPct: 0.15,
        stunFrames: 45,
        desc: 'Ira Sagrada: Invoca um pilar de luz celestial dos céus no inimigo mais próximo, causando dano sagrado em área, atordoando sobreviventes e curando 15% do HP.',
        mechanic: 'Explosão sagrada com sustentação de vida e controle.',
        color: '#f1c40f'
    },
    ciborgue: {
        id: 'ciborgue',
        name: 'Ciborgue',
        icon: '🤖',
        abilityName: 'Pulso EMP',
        abilityIcon: '⚡',
        cooldown: 6500, // 6.5s de recarga
        radius: 175,
        damage: 115,
        stunFrames: 95,
        desc: 'Sobrecarga Tática: Emite uma onda eletromagnética de 360° que destrói projéteis inimigos, causa dano elétrico e paralisa monstros por 1.6s.',
        mechanic: 'Defesa antimíssil e paralisia em área ampla.',
        color: '#00e5ff'
    }
};

const CLASSES = {
    guerreiro:  { name: 'Guerreiro',  icon: '🛡️', type: 'guerreiro',  maxHp: 190, maxMana: 60,  damage: 38, speed: 3.2, manaCost: 5,  cooldown: 280, dashCd: 1200 },
    mago:       { name: 'Mago',       icon: '🔮', type: 'mago',       maxHp: 95,  maxMana: 130, damage: 55, speed: 3.4, manaCost: 14, cooldown: 380, dashCd: 1400 },
    atirador:   { name: 'Atirador',   icon: '🏹', type: 'atirador',   maxHp: 115, maxMana: 85,  damage: 26, speed: 4.0, manaCost: 8,  cooldown: 170, dashCd: 1000 },
    assassino:  { name: 'Assassino',  icon: '🗡️', type: 'assassino',  maxHp: 105, maxMana: 65,  damage: 24, speed: 5.0, manaCost: 3,  cooldown: 95,  dashCd: 800 },
    vampiro:    { name: 'Vampiro',    icon: '🧛', type: 'vampiro',    maxHp: 150, maxMana: 70,  damage: 32, speed: 4.2, manaCost: 4,  cooldown: 170, dashCd: 900 },
    paladino:   { name: 'Paladino',   icon: '⚜️', type: 'paladino',   maxHp: 210, maxMana: 80,  damage: 34, speed: 3.1, manaCost: 7,  cooldown: 310, dashCd: 1150 },
    necromante: { name: 'Necromante', icon: '💀', type: 'necromante', maxHp: 100, maxMana: 120, damage: 46, speed: 3.3, manaCost: 11, cooldown: 340, dashCd: 1300 },
    samurai:    { name: 'Samurai',    icon: '⚔️', type: 'samurai',    maxHp: 130, maxMana: 75,  damage: 42, speed: 4.5, manaCost: 5,  cooldown: 210, dashCd: 850 }
};

/* ----------------------------------------------------
   ESTADO E VARIÁVEIS DO JOGO
---------------------------------------------------- */
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;
let dpr = 1;

let gameRunning = false;
let gamePaused = false;
let isUpgradingWave = false;
let score = 0;
let elapsedSeconds = 0;
let runCoinsEarned = 0;
let keys = {};
let mousePos = { x: 400, y: 300 };
let isMouseDown = false;
let isMobileAttacking = false;

let player = null;
let enemies = [];
let projectiles = [];
let dropPickups = [];
let damageTexts = [];
let slashVisuals = [];
let clawVisuals = [];
let particleEffects = [];
let shockwaveEffects = [];
let dashGhosts = [];
let shadowMinions = [];
let arcanePrisonFields = [];
let hellRifts = [];
let divineBeams = [];

// Entidades de Chefão
let activeBoss = null;
let bossProjectiles = [];
let bossTelegraphs = [];
let bossShockwaveRings = [];

// Sistema de Cutscenes de Ataque
let cutsceneActive = false;
let cutsceneTimerMs = 0;
let cutsceneTotalMs = 600;
let cutsceneData = null;

function triggerAttackCutscene({ title, subtitle = '', tag = 'TÉCNICA SUPREMA', icon = '⚡', color = '#f1c40f', durationMs = 620, zoom = 1.09 } = {}) {
    if (!playerData.cutscenesEnabled || !gameRunning) return;
    cutsceneActive = true;
    cutsceneTimerMs = durationMs;
    cutsceneTotalMs = durationMs;
    cutsceneData = { title, subtitle, tag, icon, color, zoom };

    audio.playCutsceneImpact();

    if (typeof document !== 'undefined') {
        const overlay = document.getElementById('attack-cutscene-overlay');
        const iconEl = document.getElementById('cutscene-icon');
        const tagEl = document.getElementById('cutscene-tag');
        const titleEl = document.getElementById('cutscene-title');
        const subEl = document.getElementById('cutscene-subtitle');
        const bannerEl = document.getElementById('cutscene-banner');

        if (overlay) {
            if (overlay.style && typeof overlay.style.setProperty === 'function') {
                overlay.style.setProperty('--cutscene-color', color);
            }
            if (iconEl) iconEl.innerText = icon;
            if (tagEl) tagEl.innerText = tag;
            if (titleEl) titleEl.innerText = title;
            if (subEl) subEl.innerText = subtitle;

            // Reinicia animações CSS suavemente em triggers consecutivos
            overlay.classList.remove('hidden');
            if (bannerEl) {
                bannerEl.style.animation = 'none';
                void bannerEl.offsetWidth;
                bannerEl.style.animation = '';
            }
        }
    }
}

function endAttackCutscene() {
    cutsceneActive = false;
    cutsceneTimerMs = 0;
    cutsceneData = null;
    if (typeof document !== 'undefined') {
        const overlay = document.getElementById('attack-cutscene-overlay');
        if (overlay) overlay.classList.add('hidden');
    }
}

let screenShake = 0;
let lastAttackTime = 0;
let spawnInterval = null;
let timerInterval = null;
let bossDieUpgradeTimer = null;
let bossWarningTimeout = null;
let bannerTimeout = null;
let cardUnpauseTimeout = null;
let lastHudSyncTime = 0;
let lastFrameTime = performance.now();

// RELÓGIO DE JOGO PAUSÁVEL (EVITA QUE COOLDOWNS CORRAM NO PAUSE)
let totalPausedMs = 0;
let pauseStartedAt = null;
function getGameTime() {
    if (pauseStartedAt !== null) return pauseStartedAt - totalPausedMs;
    return Date.now() - totalPausedMs;
}
function pauseGameClock() {
    if (pauseStartedAt === null) pauseStartedAt = Date.now();
}
function resumeGameClock() {
    if (pauseStartedAt !== null) {
        totalPausedMs += Date.now() - pauseStartedAt;
        pauseStartedAt = null;
    }
}
function resetGameClock() {
    totalPausedMs = 0;
    pauseStartedAt = null;
}

function findNearestEnemy(x, y, maxRange = Infinity) {
    let nearest = null;
    let minDist = maxRange;
    if (activeBoss) {
        const distB = Math.hypot(activeBoss.x - x, activeBoss.y - y);
        if (distB < minDist) {
            minDist = distB;
            nearest = activeBoss;
        }
    }
    for (let i = 0; i < enemies.length; i++) {
        const e = enemies[i];
        if (!e || e.isDead) continue;
        const d = Math.hypot(e.x - x, e.y - y);
        if (d < minDist) {
            minDist = d;
            nearest = e;
        }
    }
    return nearest;
}

function findStrongestEnemy() {
    if (activeBoss) return activeBoss;
    let best = null;
    let bestHp = -1;
    for (let i = 0; i < enemies.length; i++) {
        const e = enemies[i];
        if (!e || e.isDead) continue;
        if (e.hp > bestHp) {
            bestHp = e.hp;
            best = e;
        }
    }
    return best;
}

// SISTEMA DE ONDAS: 50 INIMIGOS COM CHEFÃO ÉPICO NO FINAL
const ENEMIES_PER_WAVE = 50;
let waveLevel = 1;
let waveEnemiesSpawned = 0;
let waveEnemiesKilled = 0;
let enemyHpMultiplier = 1.0;
let enemySpeedMultiplier = 1.0;

// CONTROLES TOUCH VIRTUAIS
let joystickActive = false;
let joystickTouchId = null;
let joystickCenter = { x: 0, y: 0 };
let joystickVector = { x: 0, y: 0 };
const JOYSTICK_MAX_RADIUS = 42;

/* ----------------------------------------------------
   REDIMENSIONAMENTO COM SUPORTE A DPR OTIMIZADO
---------------------------------------------------- */
function resizeGame() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const vp = window.visualViewport;
    canvasWidth = Math.max(300, Math.floor(vp ? vp.width : window.innerWidth));
    canvasHeight = Math.max(240, Math.floor(vp ? vp.height : window.innerHeight));

    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (player) {
        player.x = Math.max(player.radius, Math.min(canvasWidth - player.radius, player.x));
        player.y = Math.max(player.radius, Math.min(canvasHeight - player.radius, player.y));
    }
    if (activeBoss && !activeBoss.entering) {
        activeBoss.x = Math.max(activeBoss.radius, Math.min(canvasWidth - activeBoss.radius, activeBoss.x));
        activeBoss.y = Math.max(activeBoss.radius, Math.min(canvasHeight - activeBoss.radius, activeBoss.y));
    }
}

window.addEventListener('resize', resizeGame);
window.addEventListener('orientationchange', () => setTimeout(resizeGame, 200));
if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener('resize', resizeGame);
}

/* ----------------------------------------------------
   EFEITOS VISUAIS COM CONTROLE DE DESEMPENHO
---------------------------------------------------- */
class Particle {
    constructor(x, y, color, speed = 3, size = 3, life = 16) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const spd = (Math.random() * 0.7 + 0.3) * speed;
        this.vx = Math.cos(angle) * spd;
        this.vy = Math.sin(angle) * spd;
        this.size = size;
        this.maxLife = life;
        this.life = life;
    }
    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vx *= Math.pow(0.94, dt);
        this.vy *= Math.pow(0.94, dt);
        this.life -= dt;
    }
    draw() {
        const progress = Math.max(0, this.life / this.maxLife);
        ctx.save();
        ctx.globalAlpha = progress;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.5, this.size * progress), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class ShockwaveEffect {
    constructor(x, y, maxRadius = 45, color = '#66fcf1', lineWidth = 2.5) {
        this.x = x;
        this.y = y;
        this.radius = 5;
        this.maxRadius = maxRadius;
        this.color = color;
        this.lineWidth = lineWidth;
        this.life = 12;
        this.maxLife = 12;
    }
    update(dt) {
        this.radius += ((this.maxRadius - this.radius) * 0.25 + 1.5) * dt;
        this.life -= dt;
    }
    draw() {
        const progress = Math.max(0, this.life / this.maxLife);
        ctx.save();
        ctx.globalAlpha = progress;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = Math.max(1, this.lineWidth * progress);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
}

class DashGhost {
    constructor(x, y, angle, color, radius) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.color = color;
        this.radius = radius;
        this.life = 9;
        this.maxLife = 9;
    }
    update(dt) {
        this.life -= dt;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = Math.max(0, (this.life / this.maxLife) * 0.35);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class DropPickup {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.radius = type === 'coin' ? 8 : 10;
        this.life = 600;
        this.bob = Math.random() * Math.PI * 2;
        this.vx = (Math.random() - 0.5) * 3;
        this.vy = (Math.random() - 0.5) * 3;
    }

    update(dt) {
        this.life -= dt;
        this.bob += 0.08 * dt;

        if (Math.abs(this.vx) > 0.05 || Math.abs(this.vy) > 0.05) {
            this.x += this.vx * dt;
            this.y += this.vy * dt;
            this.vx *= Math.pow(0.9, dt);
            this.vy *= Math.pow(0.9, dt);
        }

        if (player) {
            const magnetDist = 130 * player.magnetRangeMultiplier;
            const dist = Math.hypot(player.x - this.x, player.y - this.y);
            if (dist < magnetDist) {
                const angle = Math.atan2(player.y - this.y, player.x - this.x);
                const speed = Math.min(11, 4 + (magnetDist - dist) * 0.06);
                this.x += Math.cos(angle) * speed * dt;
                this.y += Math.sin(angle) * speed * dt;
            }
            if (dist < player.radius + this.radius) {
                this.collect();
                return false;
            }
        }
        return this.life > 0;
    }

    collect() {
        triggerHaptic(12);
        if (this.type === 'coin') {
            const baseAmount = Math.floor(Math.random() * 3) + 3;
            const amount = Math.round(baseAmount * player.coinMultiplier);
            playerData.coins += amount;
            runCoinsEarned += amount;
            savePlayerData();
            audio.playCoin();
            damageTexts.push(new DamageText(this.x, this.y - 10, `+${amount} 🪙`, '#f1c40f', 13, true));
            if (shockwaveEffects.length < 10) {
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 20, '#f1c40f', 2));
            }
        } else if (this.type === 'heal') {
            const heal = Math.round(player.maxHp * 0.35);
            player.hp = Math.min(player.maxHp, player.hp + heal);
            damageTexts.push(new DamageText(this.x, this.y - 10, `+${heal} HP`, '#2ecc71', 13, true));
            if (shockwaveEffects.length < 10) {
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 25, '#2ecc71', 2));
            }
            audio.playCoin();
        } else if (this.type === 'mana') {
            const manaGain = Math.round(player.maxMana * 0.5);
            player.mana = Math.min(player.maxMana, player.mana + manaGain);
            damageTexts.push(new DamageText(this.x, this.y - 10, `+${manaGain} MP`, '#3498db', 13, true));
            if (shockwaveEffects.length < 10) {
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 25, '#3498db', 2));
            }
            audio.playCoin();
        }
        updateHUD();
    }

    draw() {
        ctx.save();
        const yOffset = Math.sin(this.bob) * 3;
        ctx.translate(this.x, this.y + yOffset);

        if (this.type === 'coin') {
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f1c40f';
            ctx.beginPath();
            ctx.arc(0, 0, 5, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.type === 'heal') {
            ctx.fillStyle = '#2ecc71';
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-1.5, -4, 3, 8);
            ctx.fillRect(-4, -1.5, 8, 3);
        } else if (this.type === 'mana') {
            ctx.fillStyle = '#3498db';
            ctx.beginPath();
            ctx.moveTo(0, -8);
            ctx.lineTo(6, 2);
            ctx.lineTo(0, 8);
            ctx.lineTo(-6, 2);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }
}

class ShadowMinion {
    constructor(x, y, index, variant = 'shadow') {
        const offsetAngles = [-0.8, 0.8, Math.PI];
        const ang = offsetAngles[index % offsetAngles.length] || 0;
        this.x = x + Math.cos(ang) * 42;
        this.y = y + Math.sin(ang) * 42;
        this.variant = variant;
        this.maxHp = variant === 'skeleton' ? 220 : 180;
        this.hp = this.maxHp;
        this.damage = variant === 'skeleton' ? 48 : 42;
        this.speed = variant === 'skeleton' ? 3.9 : 3.6;
        this.radius = 16;
        this.lastAttack = 0;
        this.cooldown = variant === 'skeleton' ? 440 : 480;
    }

    update(dt) {
        let nearestTarget = activeBoss;
        let minDist = activeBoss ? Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y) : Infinity;

        if (!nearestTarget) {
            enemies.forEach(enemy => {
                const dist = Math.hypot(enemy.x - this.x, enemy.y - this.y);
                if (dist < minDist) {
                    minDist = dist;
                    nearestTarget = enemy;
                }
            });
        }

        if (nearestTarget) {
            const angle = Math.atan2(nearestTarget.y - this.y, nearestTarget.x - this.x);
            if (minDist > (nearestTarget.radius + this.radius + 10)) {
                this.x += Math.cos(angle) * this.speed * dt;
                this.y += Math.sin(angle) * this.speed * dt;
            } else {
                const now = getGameTime();
                if (now - this.lastAttack > this.cooldown) {
                    nearestTarget.takeDamage(this.damage, angle, 6);
                    this.lastAttack = now;
                    const slashColor = this.variant === 'skeleton' ? '#00e676' : '#9b59b6';
                    slashVisuals.push(new SlashEffect(this.x, this.y, angle, 75, slashColor));
                    audio.playSlash();
                }
            }
        } else if (player) {
            const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);
            if (distToPlayer > 55) {
                const angle = Math.atan2(player.y - this.y, player.x - this.x);
                this.x += Math.cos(angle) * this.speed * dt;
                this.y += Math.sin(angle) * this.speed * dt;
            }
        }
    }

    takeDamage(amount) {
        this.hp -= amount;
        const txtColor = this.variant === 'skeleton' ? "#00e676" : "#9b59b6";
        damageTexts.push(new DamageText(this.x, this.y - 10, Math.round(amount), txtColor, 12));
        if (this.hp <= 0) {
            const idx = shadowMinions.indexOf(this);
            if (idx > -1) shadowMinions.splice(idx, 1);
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        const isSkel = this.variant === 'skeleton';
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(-15, -this.radius - 8, 30, 4);
        ctx.fillStyle = isSkel ? '#00e676' : '#9b59b6';
        ctx.fillRect(-15, -this.radius - 8, Math.max(0, (this.hp / this.maxHp) * 30), 4);

        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = isSkel ? '#1c2833' : '#4a235a';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = isSkel ? '#00e676' : '#9b59b6';
        ctx.stroke();

        if (isSkel) {
            ctx.fillStyle = '#00e676';
            ctx.fillRect(-5, -4, 3, 3);
            ctx.fillRect(2, -4, 3, 3);
            ctx.fillStyle = '#ecf0f1';
            ctx.fillRect(6, -1, 10, 3);
        } else {
            ctx.fillStyle = '#d7bde2';
            ctx.fillRect(5, -2, 8, 3);
        }
        ctx.restore();
    }
}

class SlashEffect {
    constructor(x, y, angle, length = 85, color = '#66fcf1') {
        this.x = x !== undefined ? x : Math.random() * canvasWidth;
        this.y = y !== undefined ? y : Math.random() * canvasHeight;
        this.angle = angle !== undefined ? angle : Math.random() * Math.PI * 2;
        this.length = length;
        this.color = color;
        this.life = 11;
        this.maxLife = 11;
    }
    update(dt) {
        this.life -= dt;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        const alpha = Math.max(0, this.life / this.maxLife);
        ctx.globalAlpha = alpha;

        ctx.beginPath();
        ctx.moveTo(-this.length / 2, -4);
        ctx.quadraticCurveTo(0, 15, this.length / 2, -4);
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3.5 * alpha;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-this.length * 0.4, -2);
        ctx.quadraticCurveTo(0, 9, this.length * 0.4, -2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8 * alpha;
        ctx.stroke();

        ctx.restore();
    }
}

class ClawSlashEffect {
    constructor(x, y, angle, length = 75) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.length = length;
        this.life = 12;
        this.maxLife = 12;
    }
    update(dt) {
        this.life -= dt;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        const alpha = Math.max(0, this.life / this.maxLife);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#ff1744';
        ctx.lineWidth = 3 * alpha;

        const offsets = [-10, 0, 10];
        offsets.forEach(off => {
            ctx.beginPath();
            ctx.moveTo(-this.length / 2, off - 5);
            ctx.quadraticCurveTo(0, off + 14, this.length / 2, off - 5);
            ctx.stroke();
        });
        ctx.restore();
    }
}

class DamageText {
    constructor(x, y, text, color = '#ff4d4d', size = 13, isCrit = false) {
        const margin = Math.min(75, Math.max(40, canvasWidth * 0.16));
        const rawX = x + (Math.random() - 0.5) * 12;
        this.x = Math.max(margin, Math.min(canvasWidth - margin, rawX));
        this.y = Math.max(24, y);
        this.text = text;
        this.color = color;
        this.size = isCrit ? size * 1.25 : size;
        this.life = isCrit ? 45 : 36;
        this.maxLife = this.life;
        this.isCrit = isCrit;
        this.vy = isCrit ? -1.3 : -0.85;
    }
    update(dt) {
        this.y += this.vy * dt;
        this.vy *= Math.pow(0.95, dt);
        this.life -= dt;
    }
    draw() {
        ctx.save();
        const alpha = Math.max(0, this.life / this.maxLife);
        ctx.globalAlpha = alpha;
        ctx.font = `bold ${this.size}px 'Segoe UI', system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
}

class Projectile {
    constructor(x, y, angle, speed, damage, type = 'arrow', isCrit = false) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.damage = damage;
        this.type = type;
        this.isCrit = isCrit;
        const areaMult = player ? player.areaMultiplier : 1;
        this.radius = type === 'fireball' ? (13 * areaMult) : 
                     (type === 'cannonball' ? 9 :
                     (type === 'wind_slash' ? (18 * areaMult) :
                     (type === 'necrotic' ? (7.5 * areaMult) :
                     (type === 'mecha_bullet' ? 5.5 : (4.5 * areaMult)))));
        this.pierceLeft = type === 'wind_slash' ? 4 : (type === 'necrotic' ? 3 : 1);
        this.hitTargets = new Set();
        this.markedForDeletion = false;
        this.range = type === 'wind_slash' ? Math.min(340, Math.max(canvasWidth, canvasHeight) * 0.45) : Math.max(canvasWidth, canvasHeight) * 0.9;
        this.traveled = 0;
    }

    explodeAoE() {
        audio.playExplosion();
        if (shockwaveEffects.length < 12) {
            shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 78, '#f39c12', 4));
        }
        const splashDmg = this.damage * 0.75;
        const snapshot = [...enemies];
        for (let i = 0; i < snapshot.length; i++) {
            const e = snapshot[i];
            if (!e || e.isDead) continue;
            if (Math.hypot(e.x - this.x, e.y - this.y) < 78 + e.radius) {
                e.takeDamage(splashDmg, Math.atan2(e.y - this.y, e.x - this.x), 8, this.isCrit);
            }
        }
        if (activeBoss && Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y) < 78 + activeBoss.radius) {
            activeBoss.takeDamage(splashDmg, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 2, this.isCrit);
        }
    }

    update(dt) {
        const moveDist = Math.hypot(this.vx, this.vy) * dt;
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.traveled += moveDist;

        if (Math.random() < 0.25 && particleEffects.length < 35) {
            const trailColor = this.type === 'fireball' ? '#f39c12' :
                               (this.type === 'cannonball' ? '#e74c3c' :
                               (this.type === 'necrotic' ? '#00e676' :
                               (this.type === 'wind_slash' ? '#00cec9' :
                               (this.type === 'mecha_bullet' ? '#f1c40f' : '#2ecc71'))));
            particleEffects.push(new Particle(this.x, this.y, trailColor, 1.5, 2, 8));
        }

        if (this.traveled >= this.range || this.x < -30 || this.x > canvasWidth + 30 || this.y < -30 || this.y > canvasHeight + 30) {
            this.markedForDeletion = true;
            return;
        }

        // Colisão com Chefão
        if (activeBoss && !this.hitTargets.has(activeBoss)) {
            const dist = Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y);
            if (dist < this.radius + activeBoss.radius) {
                this.hitTargets.add(activeBoss);
                activeBoss.takeDamage(this.damage, Math.atan2(this.vy, this.vx), 4, this.isCrit);
                this.pierceLeft--;
                if (this.type === 'cannonball') {
                    this.explodeAoE();
                } else if (shockwaveEffects.length < 10) {
                    const fxCol = this.type === 'fireball' ? '#e67e22' : (this.type === 'necrotic' ? '#00e676' : (this.type === 'wind_slash' ? '#00cec9' : '#2ecc71'));
                    shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 22, fxCol, 2));
                }
                if (this.pierceLeft <= 0) {
                    this.markedForDeletion = true;
                    return;
                }
            }
        }

        // Colisão com Monstros Normais
        const snapshot = [...enemies];
        for (let i = 0; i < snapshot.length; i++) {
            const enemy = snapshot[i];
            if (!enemy || enemy.isDead || this.hitTargets.has(enemy)) continue;
            const dist = Math.hypot(this.x - enemy.x, this.y - enemy.y);
            if (dist < this.radius + enemy.radius) {
                this.hitTargets.add(enemy);
                enemy.takeDamage(this.damage, Math.atan2(this.vy, this.vx), 5, this.isCrit, true);
                this.pierceLeft--;
                if (this.type === 'cannonball') {
                    this.explodeAoE();
                } else if (shockwaveEffects.length < 10) {
                    const fxCol = this.type === 'fireball' ? '#e67e22' : (this.type === 'necrotic' ? '#00e676' : (this.type === 'wind_slash' ? '#00cec9' : '#2ecc71'));
                    shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 22, fxCol, 2));
                }
                if (particleEffects.length < 35) {
                    for (let p = 0; p < 2; p++) {
                        particleEffects.push(new Particle(this.x, this.y, this.type === 'necrotic' ? '#00e676' : '#f39c12', 2.8, 2.2, 10));
                    }
                }
                if (this.pierceLeft <= 0) {
                    this.markedForDeletion = true;
                    break;
                }
            }
        }
    }

    draw() {
        ctx.save();
        if (this.type === 'wind_slash') {
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.beginPath();
            ctx.arc(0, 0, this.radius, -Math.PI * 0.42, Math.PI * 0.42);
            ctx.strokeStyle = '#00cec9';
            ctx.lineWidth = 4.5;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(2, 0, this.radius * 0.85, -Math.PI * 0.36, Math.PI * 0.36);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
            return;
        }

        if (this.type === 'necrotic') {
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.fillStyle = '#00e676';
            ctx.beginPath();
            ctx.moveTo(this.radius * 1.6, 0);
            ctx.lineTo(-this.radius, -this.radius * 0.7);
            ctx.lineTo(-this.radius * 0.5, 0);
            ctx.lineTo(-this.radius, this.radius * 0.7);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.4;
            ctx.stroke();
            ctx.restore();
            return;
        }

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        if (this.type === 'fireball') {
            ctx.fillStyle = '#f39c12';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
        } else if (this.type === 'cannonball') {
            ctx.fillStyle = '#2c3e50';
            ctx.fill();
            ctx.strokeStyle = '#f39c12';
            ctx.lineWidth = 2.5;
            ctx.stroke();
        } else if (this.type === 'mecha_bullet') {
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.strokeStyle = '#e67e22';
            ctx.lineWidth = 1.8;
            ctx.stroke();
        } else {
            ctx.fillStyle = '#2ecc71';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.4;
            ctx.stroke();
        }
        ctx.restore();
    }
}

/* ----------------------------------------------------
   ENTIDADES DO CHEFÃO (PROJÉTEIS, TELEGRAFOS E ONDAS)
---------------------------------------------------- */
class BossProjectile {
    constructor(x, y, angle, speed, damage, color = '#ff1744', radius = 7) {
        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.damage = damage;
        this.color = color;
        this.radius = radius;
        this.life = 360;
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.life -= dt;

        if (player && !player.isDashing && !player.isImmortal) {
            const dist = Math.hypot(player.x - this.x, player.y - this.y);
            if (dist < player.radius + this.radius) {
                player.takeDamage(this.damage);
                return false;
            }
        }
        return this.life > 0 && this.x > -60 && this.x < canvasWidth + 60 && this.y > -60 && this.y < canvasHeight + 60;
    }

    draw() {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
    }
}

class BossTelegraph {
    constructor(type, data, duration = 40) {
        this.type = type; // 'line' ou 'circle'
        this.data = data;
        this.duration = duration;
        this.life = duration;
    }
    update(dt) {
        this.life -= dt;
        return this.life > 0;
    }
    draw() {
        ctx.save();
        const progress = Math.max(0, 1 - (this.life / this.duration));
        ctx.globalAlpha = 0.22 + progress * 0.45;
        if (this.type === 'line') {
            ctx.strokeStyle = '#ff1744';
            ctx.lineWidth = this.data.width || 18;
            ctx.beginPath();
            ctx.moveTo(this.data.x1, this.data.y1);
            ctx.lineTo(this.data.x2, this.data.y2);
            ctx.stroke();
        } else if (this.type === 'circle') {
            ctx.fillStyle = 'rgba(255, 23, 68, 0.25)';
            ctx.strokeStyle = '#ff1744';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(this.data.x, this.data.y, this.data.radius * progress, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
        ctx.restore();
    }
}

class BossShockwaveRing {
    constructor(x, y, maxRadius = 180, damage = 28) {
        this.x = x;
        this.y = y;
        this.radius = 12;
        this.maxRadius = maxRadius;
        this.damage = damage;
        this.hitPlayer = false;
        this.life = 26;
        this.maxLife = 26;
    }
    update(dt) {
        this.radius += ((this.maxRadius - 12) / this.maxLife) * dt;
        this.life -= dt;
        if (!this.hitPlayer && player && !player.isDashing && !player.isImmortal) {
            const dist = Math.hypot(player.x - this.x, player.y - this.y);
            if (Math.abs(dist - this.radius) < player.radius + 8) {
                player.takeDamage(this.damage);
                this.hitPlayer = true;
            }
        }
        return this.life > 0;
    }
    draw() {
        ctx.save();
        const alpha = Math.max(0, this.life / this.maxLife);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#ff1744';
        ctx.lineWidth = 4 * alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
}

/* ----------------------------------------------------
   CLASSE PRINCIPAL DE CHEFÃO ÉPICO
---------------------------------------------------- */
class Boss {
    constructor(waveLevel) {
        this.waveLevel = waveLevel;
        this.radius = 38;
        this.x = canvasWidth / 2;
        this.y = -50; // Surge do topo da arena
        this.targetY = Math.min(145, Math.max(95, canvasHeight * 0.22));
        this.entering = true;
        this.pendingEvents = [];

        // Configuração de Chefe por Onda
        if (waveLevel === 1) {
            this.name = "Golias de Ferro";
            this.icon = "🛡️";
            this.baseHp = 2600;
            this.speed = 1.9;
            this.color = "#34495e";
            this.accent = "#e74c3c";
        } else if (waveLevel === 2) {
            this.name = "Arquimago Abissal";
            this.icon = "🔮";
            this.baseHp = 4200;
            this.speed = 2.1;
            this.color = "#2c003e";
            this.accent = "#9b59b6";
        } else if (waveLevel === 3) {
            this.name = "Quimera Carmesim";
            this.icon = "🩸";
            this.baseHp = 6800;
            this.speed = 2.4;
            this.color = "#4a000d";
            this.accent = "#ff1744";
        } else {
            this.name = `Soberano do Caos (Nvl ${waveLevel})`;
            this.icon = "👑";
            this.baseHp = 9500 + (waveLevel - 4) * 3200;
            this.speed = 2.6;
            this.color = "#1a0933";
            this.accent = "#f1c40f";
        }

        this.maxHp = Math.round(this.baseHp * enemyHpMultiplier);
        this.hp = this.maxHp;
        this.isEnraged = false;
        this.actionCooldown = 120; // frames
        this.currentAction = null;
        this.actionTimer = 0;
        this.hitFlash = 0;
        this.angle = 0;
        this.spiralAngle = 0;
        this.isSlowedBySeal = false;
        this.sealSlowTimer = 0;
    }

    takeDamage(amount, angle, knockbackForce = 2, isCrit = false) {
        this.hp -= amount;
        this.hitFlash = 4;
        
        // Resistência a empurrão de chefão
        if (this.entering) return;

        const damageColor = isCrit ? "#f1c40f" : "#ff4d4d";
        const displayTxt = isCrit ? `💥 ${Math.round(amount)}` : `${Math.round(amount)}`;
        damageTexts.push(new DamageText(this.x, this.y - 20, displayTxt, damageColor, 16, isCrit));

        if (this.hp <= this.maxHp * 0.35 && !this.isEnraged) {
            this.isEnraged = true;
            this.speed *= 1.35;
            audio.playBossAlert();
            triggerHaptic([60, 40, 120]);
            damageTexts.push(new DamageText(this.x, this.y - 45, "⚡ MODO FÚRIA! ⚡", "#ff1744", 22, true));
            shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 140, '#ff1744', 4.5));
            const bar = document.getElementById('boss-hud-bar');
            if (bar) bar.classList.add('enraged');
            const phaseBadge = document.getElementById('boss-phase-badge');
            if (phaseBadge) phaseBadge.innerText = "FÚRIA TOTAL";
        }

        this.updateBossHUD();

        if (this.hp <= 0) {
            this.die();
        }
    }

    updateBossHUD() {
        const hpVal = document.getElementById('boss-hud-hp-val');
        const fill = document.getElementById('boss-bar-fill');
        if (hpVal) hpVal.innerText = `${Math.max(0, Math.round(this.hp))} / ${this.maxHp}`;
        if (fill) {
            const pct = Math.max(0, (this.hp / this.maxHp) * 100);
            fill.style.width = `${pct}%`;
        }
    }

    die() {
        activeBoss = null;
        score += 50;
        playerData.totalKills += 1;
        audio.playExplosion();
        audio.playLevelUp();
        triggerHaptic([100, 100, 250]);
        screenShake = 12;

        const bossBar = document.getElementById('boss-hud-bar');
        if (bossBar) {
            bossBar.classList.add('hidden');
            bossBar.classList.remove('enraged');
        }

        // Chuva monumental de recompensas de chefão
        for (let i = 0; i < 24; i++) {
            const angle = (Math.PI * 2 / 24) * i;
            const dist = 30 + Math.random() * 45;
            const coin = new DropPickup(this.x + Math.cos(angle) * dist, this.y + Math.sin(angle) * dist, 'coin');
            coin.vx = Math.cos(angle) * 4;
            coin.vy = Math.sin(angle) * 4;
            dropPickups.push(coin);
        }

        dropPickups.push(new DropPickup(this.x - 20, this.y, 'heal'));
        dropPickups.push(new DropPickup(this.x + 20, this.y, 'mana'));

        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 180, '#f1c40f', 5));
        for (let i = 0; i < 20; i++) {
            particleEffects.push(new Particle(this.x, this.y, '#f1c40f', 5, 4, 25));
            particleEffects.push(new Particle(this.x, this.y, '#ff1744', 4, 3, 20));
        }

        damageTexts.push(new DamageText(this.x, this.y - 30, "👑 CHEFÃO DERROTADO! 👑", "#f1c40f", 22, true));

        // Conclui a onda e abre as cartas de melhoria
        if (bossDieUpgradeTimer) clearTimeout(bossDieUpgradeTimer);
        bossDieUpgradeTimer = setTimeout(() => {
            bossDieUpgradeTimer = null;
            if (gameRunning && !isUpgradingWave) {
                triggerWaveUpgrade();
            }
        }, 1200);
    }

    update(dt) {
        if (!player) return;

        // Animação de Entrada
        if (this.entering) {
            this.y += 2.5 * dt;
            if (this.y >= this.targetY) {
                this.y = this.targetY;
                this.entering = false;
                audio.playBossSlam();
                screenShake = 7;
                bossShockwaveRings.push(new BossShockwaveRing(this.x, this.y, 160, 25));
            }
            return;
        }

        // Eventos agendados do chefão (pausam junto com o jogo)
        for (let i = this.pendingEvents.length - 1; i >= 0; i--) {
            this.pendingEvents[i].delayMs -= dt * 16.667;
            if (this.pendingEvents[i].delayMs <= 0) {
                const fn = this.pendingEvents[i].fn;
                this.pendingEvents.splice(i, 1);
                fn();
            }
        }

        this.angle = Math.atan2(player.y - this.y, player.x - this.x);

        if (this.sealSlowTimer && this.sealSlowTimer > 0) {
            this.sealSlowTimer -= dt;
            this.isSlowedBySeal = true;
        } else {
            this.isSlowedBySeal = false;
        }

        const effectiveSpeed = this.isSlowedBySeal ? this.speed * 0.35 : this.speed;

        // Movimentação em direção ao jogador
        const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);
        const stopDist = (this.waveLevel === 2) ? 140 : 80;

        if (distToPlayer > stopDist) {
            this.x += Math.cos(this.angle) * effectiveSpeed * dt;
            this.y += Math.sin(this.angle) * effectiveSpeed * dt;
        }

        // Dano de Colisão
        if (distToPlayer < this.radius + player.radius) {
            if (!player.isDashing && !player.isImmortal) {
                player.takeDamage(this.isEnraged ? 36 : 26);
            }
        }

        // Gerenciamento dos Ataques Especiais de Chefe
        this.actionCooldown -= dt;
        if (this.actionCooldown <= 0) {
            this.executeAttackPattern();
            this.actionCooldown = this.isEnraged ? 80 : 130;
        }
    }

    executeAttackPattern() {
        if (!player) return;

        // ONDA 1: GOLIAS DE FERRO (Impacto Sísmico & Investida com Telegrafo)
        if (this.waveLevel === 1) {
            const rand = Math.random();
            if (rand < 0.5) {
                // Impacto Sísmico Duplo
                audio.playBossSlam();
                screenShake = 6;
                bossShockwaveRings.push(new BossShockwaveRing(this.x, this.y, 200, 30));
                this.pendingEvents.push({
                    delayMs: 350,
                    fn: () => {
                        bossShockwaveRings.push(new BossShockwaveRing(this.x, this.y, 240, 32));
                    }
                });
            } else {
                // Investida Telegrafada com Linha Vermelha
                const targetX = player.x;
                const targetY = player.y;
                bossTelegraphs.push(new BossTelegraph('line', { x1: this.x, y1: this.y, x2: targetX, y2: targetY, width: 24 }, 35));
                this.pendingEvents.push({
                    delayMs: 550,
                    fn: () => {
                        audio.playSlash();
                        const chargeAngle = Math.atan2(targetY - this.y, targetX - this.x);
                        this.x += Math.cos(chargeAngle) * 160;
                        this.y += Math.sin(chargeAngle) * 160;
                        this.x = Math.max(this.radius, Math.min(canvasWidth - this.radius, this.x));
                        this.y = Math.max(this.radius, Math.min(canvasHeight - this.radius, this.y));
                        bossShockwaveRings.push(new BossShockwaveRing(this.x, this.y, 110, 25));
                    }
                });
            }
        }
        // ONDA 2: ARQUIMAGO ABISSAL (Danmaku Espiral & Vórtice)
        else if (this.waveLevel === 2) {
            audio.playSpecial();
            const count = this.isEnraged ? 18 : 12;
            for (let i = 0; i < count; i++) {
                const ang = this.spiralAngle + (Math.PI * 2 / count) * i;
                bossProjectiles.push(new BossProjectile(this.x, this.y, ang, 4.2, 22, '#9b59b6', 8));
            }
            this.spiralAngle += 0.45;
            
            // Teleporte Estratégico
            if (Math.random() < 0.4) {
                this.pendingEvents.push({
                    delayMs: 400,
                    fn: () => {
                        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 80, '#9b59b6', 3));
                        this.x = Math.random() * Math.max(40, canvasWidth - 120) + 60;
                        this.y = Math.random() * Math.max(40, canvasHeight - 160) + 90;
                        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 80, '#9b59b6', 3));
                    }
                });
            }
        }
        // ONDA 3: QUIMERA CARMESIM (Sopro Flamígero & Rajada Tripla de Sangue)
        else if (this.waveLevel === 3) {
            audio.playVampireRoar();
            const baseAngle = Math.atan2(player.y - this.y, player.x - this.x);
            const spread = [-0.3, -0.15, 0, 0.15, 0.3];
            spread.forEach(offset => {
                bossProjectiles.push(new BossProjectile(this.x, this.y, baseAngle + offset, 6.5, 26, '#ff1744', 9));
            });
            bossShockwaveRings.push(new BossShockwaveRing(this.x, this.y, 130, 24));
        }
        // ONDA 4+: SOBERANO DO CAOS (Inferno de Balas e Choques Múltiplos)
        else {
            audio.playBossAlert();
            audio.playBossSlam();
            screenShake = 7;
            bossShockwaveRings.push(new BossShockwaveRing(this.x, this.y, 220, 35));
            const count = 16;
            for (let i = 0; i < count; i++) {
                const ang = (Math.PI * 2 / count) * i;
                bossProjectiles.push(new BossProjectile(this.x, this.y, ang, 5.0, 28, '#f1c40f', 8));
            }
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        // Aura de Fúria
        if (this.isEnraged) {
            ctx.save();
            ctx.strokeStyle = '#ff1744';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 12, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(255, 23, 68, 0.25)';
            ctx.fill();
            ctx.restore();
        }

        // Corpo do Chefe
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.hitFlash > 0 ? '#ffffff' : this.color;
        if (this.hitFlash > 0) this.hitFlash--;
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = this.accent;
        ctx.stroke();

        // Olhos / Núcleo do Chefe
        ctx.fillStyle = '#ff1744';
        ctx.beginPath();
        ctx.arc(15, -10, 6, 0, Math.PI * 2);
        ctx.arc(15, 10, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(17, -10, 2.5, 0, Math.PI * 2);
        ctx.arc(17, 10, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Chifres / Detalhes de armadura
        ctx.fillStyle = this.accent;
        ctx.beginPath();
        ctx.moveTo(-10, -25);
        ctx.lineTo(10, -42);
        ctx.lineTo(2, -22);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-10, 25);
        ctx.lineTo(10, 42);
        ctx.lineTo(2, 22);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }
}

/* ----------------------------------------------------
   CLASSE DO JOGADOR
---------------------------------------------------- */

/* ----------------------------------------------------
   ENTIDADE: PRISÃO ARCANA (HABILIDADE RACIAL DO ELFO)
   Imobiliza temporariamente os monstros em área
---------------------------------------------------- */
class ArcanePrisonField {
    constructor(x, y, damageBoost = 1.0) {
        this.x = x;
        this.y = y;
        this.radius = 95;
        this.life = 192; // ~3.2s a 60fps
        this.maxLife = 192;
        this.damageBoost = damageBoost;
        this.rotation = 0;
        this.pulse = 0;
    }

    update(dt) {
        this.life -= dt;
        this.rotation += 0.02 * dt;
        this.pulse += 0.05 * dt;

        if (particleEffects.length < 40 && Math.random() < 0.35) {
            const a = Math.random() * Math.PI * 2;
            const d = Math.random() * (this.radius - 8);
            particleEffects.push(new Particle(this.x + Math.cos(a) * d, this.y + Math.sin(a) * d, '#2ecc71', 2.2, 1.8, 18));
        }

        // Imobiliza monstros normais no interior do selo
        enemies.forEach(e => {
            const dist = Math.hypot(e.x - this.x, e.y - this.y);
            if (dist < this.radius + e.radius) {
                e.isTrapped = true;
                e.trappedTimer = Math.max(e.trappedTimer || 0, 30);
            }
        });

        // Desacelera chefão se colidir com o selo
        if (activeBoss) {
            const distB = Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y);
            if (distB < this.radius + activeBoss.radius) {
                activeBoss.isSlowedBySeal = true;
                activeBoss.sealSlowTimer = 25;
            }
        }

        return this.life > 0;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        const alpha = Math.min(1.0, this.life / 30);
        ctx.globalAlpha = alpha;

        // Círculo base luminoso
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(46, 204, 113, 0.09)';
        ctx.fill();
        ctx.strokeStyle = '#2ecc71';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.stroke();

        // Anel rúnico giratório
        ctx.save();
        ctx.rotate(this.rotation);
        ctx.strokeStyle = '#66fcf1';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(0, 0, this.radius * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // Símbolos rúnicos mágicos
        const runes = ['ᚱ', 'ᚨ', 'ᛝ', 'ᛏ', 'ᛋ', 'ᚹ'];
        ctx.font = '14px Arial';
        ctx.fillStyle = '#66fcf1';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 6; i++) {
            const ang = (Math.PI * 2 / 6) * i;
            const rx = Math.cos(ang) * (this.radius * 0.72);
            const ry = Math.sin(ang) * (this.radius * 0.72);
            ctx.fillText(runes[i], rx, ry);
        }

        // Pentagrama / Estrela arcana interna
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a = (Math.PI * 2 / 5) * i * 2;
            const px = Math.cos(a) * (this.radius * 0.45);
            const py = Math.sin(a) * (this.radius * 0.45);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(46, 204, 113, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // Pulso central de mana
        const pulseR = (Math.sin(this.pulse) * 0.2 + 0.8) * (this.radius * 0.3);
        ctx.beginPath();
        ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(102, 252, 241, 0.18)';
        ctx.fill();

        ctx.restore();
    }
}

/* ----------------------------------------------------
   ENTIDADE: FENDA INFERNAL (HABILIDADE RACIAL DO DEMÔNIO)
   Área de perigo telegrafada que explode após 1.1s
---------------------------------------------------- */
class HellRift {
    constructor(x, y, damageBoost = 1.0, critChance = 0.05, critMultiplier = 2.0) {
        this.x = x;
        this.y = y;
        this.radius = 105;
        this.telegraphTimer = 66; // 1.1s a 60fps
        this.maxTelegraph = 66;
        this.hasDetonated = false;
        this.damageBoost = damageBoost;
        this.critChance = critChance;
        this.critMultiplier = critMultiplier;
        this.fissurePoints = [];
        this.generateFissures();
        this.detonationVisualTimer = 0;
    }

    generateFissures() {
        for (let i = 0; i < 5; i++) {
            const baseAngle = (Math.PI * 2 / 5) * i + (Math.random() - 0.5) * 0.4;
            let curX = 0, curY = 0;
            const branch = [{ x: 0, y: 0 }];
            const segs = 4;
            for (let s = 1; s <= segs; s++) {
                const len = (this.radius / segs) * (0.8 + Math.random() * 0.4);
                const ang = baseAngle + (Math.random() - 0.5) * 0.7;
                curX += Math.cos(ang) * len;
                curY += Math.sin(ang) * len;
                branch.push({ x: curX, y: curY });
            }
            this.fissurePoints.push(branch);
        }
    }

    update(dt) {
        if (!this.hasDetonated) {
            this.telegraphTimer -= dt;

            if (particleEffects.length < 40 && Math.random() < 0.4) {
                const a = Math.random() * Math.PI * 2;
                const d = Math.random() * this.radius;
                particleEffects.push(new Particle(this.x + Math.cos(a) * d, this.y + Math.sin(a) * d, '#e67e22', 2.5, 2.0, 14));
            }

            if (this.telegraphTimer <= 0) {
                this.detonate();
            }
            return true;
        } else {
            this.detonationVisualTimer -= dt;
            return this.detonationVisualTimer > 0;
        }
    }

    detonate() {
        this.hasDetonated = true;
        this.detonationVisualTimer = 18;
        audio.playHellRiftExplode();
        screenShake = 6;
        triggerHaptic([60, 40, 90]);
        triggerAttackCutscene({
            title: 'FENDA INFERNAL!',
            subtitle: 'Chamas do abismo incineram a área',
            tag: 'PODER DEMONÍACO',
            icon: '🔥',
            color: '#e67e22',
            durationMs: 520,
            zoom: 1.07
        });

        if (shockwaveEffects.length < 12) {
            shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, this.radius * 1.25, '#ff1744', 4.5));
            shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, this.radius * 0.8, '#f39c12', 3.5));
        }

        for (let i = 0; i < 16; i++) {
            particleEffects.push(new Particle(this.x, this.y, (i % 2 === 0 ? '#ff1744' : '#f39c12'), 4.5, 3.5, 20));
        }

        const isCrit = Math.random() < this.critChance;
        const finalDamage = 135 * this.damageBoost * (isCrit ? this.critMultiplier : 1.0);

        damageTexts.push(new DamageText(this.x, this.y - 40, "🔥 EXPLOSÃO INFERNAL!", "#ff3838", 18, true));

        // Dano e interrupção em inimigos (snapshot seguro contra remoção durante o loop)
        const snapshot = [...enemies];
        for (let i = 0; i < snapshot.length; i++) {
            const e = snapshot[i];
            if (!e || e.isDead) continue;
            const dist = Math.hypot(e.x - this.x, e.y - this.y);
            if (dist < this.radius + e.radius) {
                const angle = Math.atan2(e.y - this.y, e.x - this.x);
                e.takeDamage(finalDamage, angle, 10, isCrit);
                e.lastHit = getGameTime() + 500; // Interrompe ataque
            }
        }

        if (activeBoss) {
            const distB = Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y);
            if (distB < this.radius + activeBoss.radius) {
                activeBoss.takeDamage(finalDamage * 0.85, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 3, isCrit);
                activeBoss.actionCooldown += 45; // Interrompe ataque do chefe
            }
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        if (!this.hasDetonated) {
            const progress = 1 - (this.telegraphTimer / this.maxTelegraph);
            const pulse = (Math.sin(getGameTime() * 0.012) * 0.5 + 0.5);

            // Área de perigo telegrafada
            ctx.beginPath();
            ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(231, 76, 60, ${0.10 + progress * 0.18})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(255, 69, 0, ${0.4 + pulse * 0.6})`;
            ctx.lineWidth = 2 + progress * 1.5;
            ctx.setLineDash([10, 6]);
            ctx.stroke();
            ctx.setLineDash([]);

            // Rachaduras incandescentes
            this.fissurePoints.forEach(branch => {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                branch.forEach((pt, idx) => {
                    if (idx > 0) ctx.lineTo(pt.x * (0.3 + progress * 0.7), pt.y * (0.3 + progress * 0.7));
                });
                ctx.strokeStyle = progress > 0.7 ? '#ffffff' : (progress > 0.4 ? '#ff9f43' : '#e74c3c');
                ctx.lineWidth = 2.5 + progress * 2.0;
                ctx.stroke();
            });

            // Brilho no epicentro
            ctx.beginPath();
            ctx.arc(0, 0, 16 + progress * 14, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 234, 167, ${0.3 + progress * 0.5})`;
            ctx.fill();
        } else {
            const decay = this.detonationVisualTimer / 18;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius * (1.2 - decay * 0.2), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 69, 0, ${decay * 0.35})`;
            ctx.fill();
        }

        ctx.restore();
    }
}

/* ----------------------------------------------------
   ENTIDADE: PILAR CELESTIAL (JULGAMENTO DIVINO)
---------------------------------------------------- */
class DivinePillarEffect {
    constructor(x, y, radius = 120) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.life = 28;
        this.maxLife = 28;
    }

    update(dt) {
        this.life -= dt;
        return this.life > 0;
    }

    draw() {
        const progress = Math.max(0, this.life / this.maxLife);
        ctx.save();
        ctx.globalAlpha = progress;

        // Coluna de luz descendo dos céus
        const beamW = this.radius * 0.72 * progress;
        const grad = ctx.createLinearGradient(this.x, this.y - 360, this.x, this.y);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.5, 'rgba(241, 196, 15, 0.45)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.85)');
        ctx.fillStyle = grad;
        ctx.fillRect(this.x - beamW, this.y - 360, beamW * 2, 360);

        // Anel sagrado no chão
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * (1.1 - progress * 0.2), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 196, 15, ${0.24 * progress})`;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3 * progress;
        ctx.stroke();

        ctx.restore();
    }
}

class Player {
    constructor(classKey) {
        const config = CLASSES[classKey] || CLASSES.guerreiro;
        this.type = config.type;
        this.className = config.name;
        this.classIcon = config.icon || '🛡️';
        this.baseMaxHp = config.maxHp;
        this.maxHp = config.maxHp;
        this.hp = config.maxHp;
        this.baseMaxMana = config.maxMana;
        this.maxMana = config.maxMana;
        this.mana = config.maxMana;
        this.baseDamage = config.damage;
        this.damage = config.damage;
        this.baseSpeed = config.speed;
        this.speed = config.speed;
        this.manaCost = config.manaCost;
        this.baseCooldown = config.cooldown;
        this.cooldown = config.cooldown;
        this.baseDashCd = config.dashCd || 1200;
        this.dashCd = this.baseDashCd;
        
        this.x = canvasWidth / 2;
        this.y = canvasHeight / 2;
        this.radius = 18;
        this.angle = 0;
        this.isAttacking = false;

        // Modificadores de Upgrades
        this.damageBoost = 1.0;
        this.attackSpeedBoost = 1.0;
        this.speedBoost = 1.0;
        this.critChance = 0.05;
        this.critMultiplier = 2.0;
        this.lifestealPct = 0.0;
        this.damageReduction = 0.0;
        this.dashCdrPct = 0.0;
        this.extraProjectiles = 0;
        this.magnetRangeMultiplier = 1.0;
        this.corpseExplosionLevel = 0;
        this.manaRegenMultiplier = 1.0;
        this.coinMultiplier = 1.0;
        this.areaMultiplier = 1.0;
        this.acquiredUpgrades = {};

        this.isDashing = false;
        this.lastDashTime = 0;
        this.dashDuration = 180;
        this.dashTimer = 0;
        this.attackAnimTimer = 0;
        this.holyImmortalTimer = 0;
        this.demonAuraTimer = 0;
        this.dashSpeedMultiplier = 3.2;
        this.dashAngle = 0;

        // Passivas e temporizadores de Chapéus
        this.equippedHat = playerData.equippedHat || 'hat_none';
        this.hasHolyRevive = (this.equippedHat === 'hat_halo');
        this.isShadowStealthed = false;
        this.stealthTimer = 0;
        this.hatPeriodicTimer = 0;

        // Habilidades e Temporizadores Integrados ao Delta Time
        this.fury = 0;
        this.isFireMode = false;
        this.fireModeTimer = 0;

        this.mechaCharge = 0;
        this.isMechaMode = false;
        this.mechaMaxHp = 380;
        this.mechaHp = 380;

        this.mageCharge = 0;

        this.assassinCharge = 0;
        this.isThousandSlashes = false;
        this.thousandSlashesTimer = 0;
        this.slashTick = 0;

        this.vampireCharge = 0;
        this.isVampireFrenzy = false;
        this.vampireFrenzyTimer = 0;
        this.isImmortal = false;
        this.frenzyTick = 0;

        this.paladinCharge = 0;
        this.isPaladinAegis = false;
        this.paladinAegisTimer = 0;
        this.paladinTick = 0;
        this.paladinOrbitAngle = 0;

        this.necroCharge = 0;

        this.samuraiCharge = 0;
        this.isDragonStorm = false;
        this.dragonStormTimer = 0;
        this.dragonTick = 0;

        // Habilidade Racial Única
        this.race = playerData.selectedRace || 'humano';
        this.raceConfig = RACES[this.race] || RACES.humano;
        this.raceName = this.raceConfig.name;
        this.raceIcon = this.raceConfig.icon;
        this.racialAbilityName = this.raceConfig.abilityName;
        this.racialCooldown = this.raceConfig.cooldown;
        this.lastRacialUseTime = 0;
        this.currentRacialCooldown = this.racialCooldown;
        this.isParrying = false;
        this.parryTimer = 0;
        this.isShadowStepping = false;
        this.shadowStepTimer = 0;

        this.applyHatPassives();
    }

    applyHatPassives() {
        if (this.equippedHat === 'hat_bandana') {
            this.speedBoost += 0.20;
            this.dashCdrPct += 0.35;
        } else if (this.equippedHat === 'hat_cowboy') {
            this.critChance += 0.25;
            this.critMultiplier = 2.5;
        } else if (this.equippedHat === 'hat_mage') {
            this.maxMana += 60;
            this.mana = this.maxMana;
            this.manaRegenMultiplier += 1.5;
        } else if (this.equippedHat === 'hat_pirate') {
            this.coinMultiplier += 0.8;
        } else if (this.equippedHat === 'hat_viking') {
            this.maxHp += 60;
            this.hp = this.maxHp;
            this.damageReduction += 0.20;
        } else if (this.equippedHat === 'hat_cyber_visor') {
            this.damageBoost += 0.30;
        } else if (this.equippedHat === 'hat_demon') {
            this.damageBoost += 0.35;
        } else if (this.equippedHat === 'hat_crown') {
            this.maxHp += 40;
            this.hp = this.maxHp;
            this.damageBoost += 0.40;
            this.coinMultiplier += 1.0;
        }
    }

    dash() {
        const now = getGameTime();
        const realDashCd = this.dashCd * Math.max(0.3, 1 - this.dashCdrPct);
        if (now - this.lastDashTime < realDashCd) return;

        this.lastDashTime = now;
        this.isDashing = true;
        this.dashTimer = this.dashDuration;
        this.dashAngle = this.angle;
        audio.playDash();
        triggerHaptic(20);

        // Capuz das Sombras: Furtividade e Bônus de Dano
        if (this.equippedHat === 'hat_hood') {
            this.isShadowStealthed = true;
            this.stealthTimer = 72; // ~1.2 segundos
            damageTexts.push(new DamageText(this.x, this.y - 20, "👤 FURTIVO!", "#66fcf1", 14, true));
        }

        const ghostColor = (this.type === 'vampiro') ? '#ff1744' : (this.equippedHat === 'hat_hood' ? '#2c3e50' : '#1abc9c');
        if (shockwaveEffects.length < 10) {
            shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 40, ghostColor, 2.5));
        }

        if (particleEffects.length < 35) {
            for (let i = 0; i < 5; i++) {
                particleEffects.push(new Particle(this.x, this.y, ghostColor, 3.5, 2.5, 12));
            }
        }
    }

    addSpecialCharge(amount) {
        if (this.type === 'guerreiro' && !this.isFireMode) {
            this.fury = Math.min(100, this.fury + amount);
            if (this.fury >= 100) this.activateFireMode();
        } else if (this.type === 'atirador' && !this.isMechaMode) {
            this.mechaCharge = Math.min(100, this.mechaCharge + amount);
        } else if (this.type === 'mago') {
            this.mageCharge = Math.min(100, this.mageCharge + amount);
        } else if (this.type === 'assassino' && !this.isThousandSlashes) {
            this.assassinCharge = Math.min(100, this.assassinCharge + amount);
        } else if (this.type === 'vampiro' && !this.isVampireFrenzy) {
            this.vampireCharge = Math.min(100, this.vampireCharge + amount);
        } else if (this.type === 'paladino' && !this.isPaladinAegis) {
            this.paladinCharge = Math.min(100, this.paladinCharge + amount);
        } else if (this.type === 'necromante') {
            this.necroCharge = Math.min(100, this.necroCharge + amount);
        } else if (this.type === 'samurai' && !this.isDragonStorm) {
            this.samuraiCharge = Math.min(100, this.samuraiCharge + amount);
        }
        updateHUD();
    }

    activateFireMode() {
        this.isFireMode = true;
        this.fireModeTimer = 10;
        audio.playSpecial();
        triggerHaptic(40);
        damageTexts.push(new DamageText(this.x, this.y - 35, "🔥 MODO FOGO! 🔥", "#ff4500", 18, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 90, '#e67e22', 3.5));
        triggerAttackCutscene({
            title: 'LÂMINA SOLAR: MODO FOGO!',
            subtitle: 'Chamas ardentes ampliam cada golpe por 10s',
            tag: 'ESPECIAL • GUERREIRO',
            icon: '🔥',
            color: '#e67e22',
            durationMs: 720,
            zoom: 1.1
        });
    }

    activateThousandSlashes() {
        this.isThousandSlashes = true;
        this.thousandSlashesTimer = 10;
        this.assassinCharge = 0;
        this.slashTick = 0;
        audio.playSpecial();
        triggerHaptic(40);
        damageTexts.push(new DamageText(this.x, this.y - 35, "⚔️ 1000 CORTES! ⚔️", "#e74c3c", 20, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 100, '#e74c3c', 4));
        triggerAttackCutscene({
            title: 'DANÇA DOS 1000 CORTES!',
            subtitle: 'Lâminas espectrais fatiam toda a arena',
            tag: 'ESPECIAL • ASSASSINO',
            icon: '🗡️',
            color: '#e74c3c',
            durationMs: 720,
            zoom: 1.12
        });
    }

    activateVampireFrenzy() {
        this.isVampireFrenzy = true;
        this.isImmortal = true;
        this.vampireFrenzyTimer = 5;
        this.vampireCharge = 0;
        this.frenzyTick = 0;
        audio.playVampireRoar();
        triggerHaptic([40, 40, 100]);
        damageTexts.push(new DamageText(this.x, this.y - 40, "🦇 FRENESI IMORTAL! 🦇", "#ff1744", 20, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 100, '#ff1744', 4));
        triggerAttackCutscene({
            title: 'FRENESI CARMESIM IMORTAL!',
            subtitle: 'Imortalidade absoluta e fúria sanguinária por 5s',
            tag: 'ESPECIAL • VAMPIRO',
            icon: '🦇',
            color: '#ff1744',
            durationMs: 760,
            zoom: 1.12
        });
    }

    triggerShadowSummon() {
        this.mageCharge = 0;
        audio.playSpecial();
        triggerHaptic(35);
        updateHUD();
        shadowMinions = [];
        shadowMinions.push(new ShadowMinion(this.x, this.y, 0, 'shadow'));
        shadowMinions.push(new ShadowMinion(this.x, this.y, 1, 'shadow'));
        damageTexts.push(new DamageText(this.x, this.y - 40, "👥 SOMBRAS!", "#9b59b6", 18, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 75, '#9b59b6', 3.5));
        triggerAttackCutscene({
            title: 'INVOCAÇÃO DAS SOMBRAS!',
            subtitle: 'Guardiões sombrios entram no campo de batalha',
            tag: 'ESPECIAL • MAGO',
            icon: '🔮',
            color: '#9b59b6',
            durationMs: 680,
            zoom: 1.09
        });
    }

    activateMechaMode() {
        this.isMechaMode = true;
        this.mechaHp = this.mechaMaxHp;
        this.radius = 30;
        audio.playSpecial();
        triggerHaptic(35);
        damageTexts.push(new DamageText(this.x, this.y - 35, "🤖 MECHA TITAN!", "#f1c40f", 20, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 90, '#f1c40f', 4));
        updateHUD();
        triggerAttackCutscene({
            title: 'PROTOCOLO MECHA TITAN!',
            subtitle: 'Armadura pesada e canhões quádruplos ativados',
            tag: 'ESPECIAL • ATIRADOR',
            icon: '🤖',
            color: '#f1c40f',
            durationMs: 760,
            zoom: 1.1
        });
    }

    activatePaladinAegis() {
        this.isPaladinAegis = true;
        this.paladinAegisTimer = 8;
        this.paladinCharge = 0;
        this.paladinTick = 0;
        audio.playPaladinShield();
        triggerHaptic([35, 30, 60]);
        damageTexts.push(new DamageText(this.x, this.y - 38, "⚜️ BASTIÃO SOLAR! ⚜️", "#f1c40f", 20, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 115, '#f1c40f', 4.5));
        const heal = Math.round(this.maxHp * 0.25);
        this.hp = Math.min(this.maxHp, this.hp + heal);
        updateHUD();
        triggerAttackCutscene({
            title: 'ÉGIDE DO SOL INVICTO!',
            subtitle: 'Escudos sagrados orbitam e purificam projéteis por 8s',
            tag: 'ESPECIAL • PALADINO',
            icon: '⚜️',
            color: '#f1c40f',
            durationMs: 740,
            zoom: 1.1
        });
    }

    triggerNecroLegion() {
        this.necroCharge = 0;
        audio.playNecroSummon();
        triggerHaptic([40, 30, 80]);
        shadowMinions = [];
        for (let i = 0; i < 3; i++) {
            shadowMinions.push(new ShadowMinion(this.x, this.y, i, 'skeleton'));
        }
        const blastDmg = 130 * this.damageBoost;
        const snapshot = [...enemies];
        for (let i = 0; i < snapshot.length; i++) {
            const e = snapshot[i];
            if (!e || e.isDead) continue;
            if (Math.hypot(e.x - this.x, e.y - this.y) < 160 + e.radius) {
                e.takeDamage(blastDmg, Math.atan2(e.y - this.y, e.x - this.x), 9, true);
            }
        }
        if (activeBoss && Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y) < 160 + activeBoss.radius) {
            activeBoss.takeDamage(blastDmg, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 3, true);
        }
        damageTexts.push(new DamageText(this.x, this.y - 40, "💀 LEGIÃO DOS MORTOS!", "#00e676", 20, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 155, '#00e676', 4.5));
        updateHUD();
        triggerAttackCutscene({
            title: 'CHAMADO DO ABISMO!',
            subtitle: '3 Cavaleiros Esqueletos erguem-se das trevas',
            tag: 'ESPECIAL • NECROMANTE',
            icon: '💀',
            color: '#00e676',
            durationMs: 740,
            zoom: 1.1
        });
    }

    activateDragonStorm() {
        this.isDragonStorm = true;
        this.dragonStormTimer = 6;
        this.samuraiCharge = 0;
        this.dragonTick = 0;
        audio.playDragonRoar();
        triggerHaptic([50, 35, 90]);
        damageTexts.push(new DamageText(this.x, this.y - 40, "🐉 TEMPESTADE DO DRAGÃO!", "#00cec9", 20, true));
        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 130, '#00cec9', 4.5));
        updateHUD();
        triggerAttackCutscene({
            title: 'TEMPESTADE DO DRAGÃO!',
            subtitle: 'Cortes dimensionais triplos e fúria cortante por 6s',
            tag: 'ESPECIAL • SAMURAI',
            icon: '🐉',
            color: '#00cec9',
            durationMs: 760,
            zoom: 1.12
        });
    }

    triggerSpecialAbility() {
        if (this.type === 'vampiro' && this.vampireCharge >= 100 && !this.isVampireFrenzy) {
            this.activateVampireFrenzy();
        } else if (this.type === 'atirador' && this.mechaCharge >= 100 && !this.isMechaMode) {
            this.activateMechaMode();
        } else if (this.type === 'mago' && this.mageCharge >= 100) {
            this.triggerShadowSummon();
        } else if (this.type === 'assassino' && this.assassinCharge >= 100) {
            this.activateThousandSlashes();
        } else if (this.type === 'guerreiro' && this.fury >= 100 && !this.isFireMode) {
            this.activateFireMode();
        } else if (this.type === 'paladino' && this.paladinCharge >= 100 && !this.isPaladinAegis) {
            this.activatePaladinAegis();
        } else if (this.type === 'necromante' && this.necroCharge >= 100) {
            this.triggerNecroLegion();
        } else if (this.type === 'samurai' && this.samuraiCharge >= 100 && !this.isDragonStorm) {
            this.activateDragonStorm();
        } else {
            this.useAbility();
        }
    }


    useRacialAbility() {
        if (!gameRunning || gamePaused || this.hp <= 0) return;
        const now = getGameTime();
        const cd = this.currentRacialCooldown || this.racialCooldown;
        if (now - this.lastRacialUseTime < cd) {
            return;
        }

        if (this.race === 'humano') {
            this.isParrying = true;
            this.parryTimer = this.raceConfig.parryWindow; // 650ms de guarda
            this.lastRacialUseTime = now;
            this.currentRacialCooldown = this.raceConfig.missCooldown; // 6.5s se errar
            audio.playParryPrime();
            triggerHaptic(25);
            damageTexts.push(new DamageText(this.x, this.y - 30, "🛡️ GUARDA ATIVA!", "#3498db", 15, true));
        } else if (this.race === 'elfo') {
            this.lastRacialUseTime = now;
            this.currentRacialCooldown = this.raceConfig.cooldown;
            audio.playArcanePrison();
            triggerHaptic(30);

            let targetX = this.x + Math.cos(this.angle) * 150;
            let targetY = this.y + Math.sin(this.angle) * 150;
            const nearest = findNearestEnemy(this.x, this.y, this.raceConfig.range);
            if (nearest) {
                targetX = nearest.x;
                targetY = nearest.y;
            }
            targetX = Math.max(90, Math.min(canvasWidth - 90, targetX));
            targetY = Math.max(90, Math.min(canvasHeight - 90, targetY));

            arcanePrisonFields.push(new ArcanePrisonField(targetX, targetY, this.damageBoost));
            damageTexts.push(new DamageText(targetX, targetY - 35, "🔮 PRISÃO ARCANA!", "#2ecc71", 16, true));
            triggerAttackCutscene({
                title: 'PRISÃO ARCANA!',
                subtitle: 'Selo rúnico aprisiona os inimigos na área',
                tag: 'PODER RACIAL • ELFO',
                icon: '🔮',
                color: '#2ecc71',
                durationMs: 460,
                zoom: 1.06
            });
        } else if (this.race === 'vampiro') {
            this.lastRacialUseTime = now;
            this.currentRacialCooldown = this.raceConfig.cooldown;
            audio.playShadowStep();
            triggerHaptic(25);

            // Ponto de partida: névoa sombria
            for (let i = 0; i < 8; i++) {
                particleEffects.push(new Particle(this.x, this.y, (i % 2 === 0 ? '#ff1744' : '#2c003e'), 3.5, 3.0, 16));
            }
            if (shockwaveEffects.length < 10) {
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 45, '#2c003e', 3));
            }

            const moveAngle = (joystickActive && (joystickVector.x !== 0 || joystickVector.y !== 0))
                ? Math.atan2(joystickVector.y, joystickVector.x)
                : this.angle;

            let destX = this.x + Math.cos(moveAngle) * this.raceConfig.blinkDist;
            let destY = this.y + Math.sin(moveAngle) * this.raceConfig.blinkDist;

            destX = Math.max(this.radius + 10, Math.min(canvasWidth - this.radius - 10, destX));
            destY = Math.max(this.radius + 10, Math.min(canvasHeight - this.radius - 10, destY));

            this.isShadowStepping = true;
            this.shadowStepTimer = 7; // ~120ms (sem invulnerabilidade prolongada)

            this.x = destX;
            this.y = destY;

            // Ponto de chegada: explosão de névoa e golpe de emboscada
            for (let i = 0; i < 8; i++) {
                particleEffects.push(new Particle(this.x, this.y, '#ff1744', 3.5, 3.0, 16));
            }
            clawVisuals.push(new ClawSlashEffect(this.x, this.y, moveAngle, 65));

            const ambushDmg = this.raceConfig.ambushDamage * this.damageBoost;
            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const e = snapshot[i];
                if (!e || e.isDead) continue;
                const dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < this.raceConfig.ambushRadius + e.radius) {
                    e.takeDamage(ambushDmg, Math.atan2(e.y - this.y, e.x - this.x), 5);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y);
                if (distB < this.raceConfig.ambushRadius + activeBoss.radius) {
                    activeBoss.takeDamage(ambushDmg, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 2);
                }
            }

            damageTexts.push(new DamageText(this.x, this.y - 30, "🦇 PASSO DAS SOMBRAS!", "#ff1744", 15, true));
            triggerAttackCutscene({
                title: 'PASSO DAS SOMBRAS!',
                subtitle: 'Emboscada instantânea em névoa sombria',
                tag: 'PODER RACIAL • VAMPIRO',
                icon: '🦇',
                color: '#ff1744',
                durationMs: 440,
                zoom: 1.07
            });
        } else if (this.race === 'demonio') {
            this.lastRacialUseTime = now;
            this.currentRacialCooldown = this.raceConfig.cooldown;
            audio.playHellRiftOpen();
            triggerHaptic(30);

            let targetX = this.x + Math.cos(this.angle) * 110;
            let targetY = this.y + Math.sin(this.angle) * 110;

            targetX = Math.max(95, Math.min(canvasWidth - 95, targetX));
            targetY = Math.max(95, Math.min(canvasHeight - 95, targetY));

            hellRifts.push(new HellRift(targetX, targetY, this.damageBoost, this.critChance, this.critMultiplier));
            damageTexts.push(new DamageText(targetX, targetY - 25, "⚠️ FENDA INFERNAL!", "#e67e22", 15, true));
        } else if (this.race === 'celestial') {
            this.lastRacialUseTime = now;
            this.currentRacialCooldown = this.raceConfig.cooldown;
            audio.playDivineJudgment();
            triggerHaptic([35, 30, 70]);

            let targetX = this.x + Math.cos(this.angle) * 130;
            let targetY = this.y + Math.sin(this.angle) * 130;
            const nearest = findNearestEnemy(this.x, this.y, 260);
            if (nearest) {
                targetX = nearest.x;
                targetY = nearest.y;
            }
            targetX = Math.max(60, Math.min(canvasWidth - 60, targetX));
            targetY = Math.max(60, Math.min(canvasHeight - 60, targetY));

            divineBeams.push(new DivinePillarEffect(targetX, targetY, this.raceConfig.radius));
            if (shockwaveEffects.length < 12) {
                shockwaveEffects.push(new ShockwaveEffect(targetX, targetY, this.raceConfig.radius, '#f1c40f', 4));
            }

            const divineDmg = this.raceConfig.damage * this.damageBoost;
            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const e = snapshot[i];
                if (!e || e.isDead) continue;
                const dist = Math.hypot(e.x - targetX, e.y - targetY);
                if (dist < this.raceConfig.radius + e.radius) {
                    e.takeDamage(divineDmg, Math.atan2(e.y - targetY, e.x - targetX), 8, true);
                    if (!e.isDead) e.stunTimer = Math.max(e.stunTimer || 0, this.raceConfig.stunFrames);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(activeBoss.x - targetX, activeBoss.y - targetY);
                if (distB < this.raceConfig.radius + activeBoss.radius) {
                    activeBoss.takeDamage(divineDmg * 0.9, Math.atan2(activeBoss.y - targetY, activeBoss.x - targetX), 3, true);
                }
            }

            const heal = Math.max(5, Math.round(this.maxHp * this.raceConfig.healPct));
            this.hp = Math.min(this.maxHp, this.hp + heal);
            damageTexts.push(new DamageText(targetX, targetY - 35, "🌩️ JULGAMENTO DIVINO!", "#f1c40f", 18, true));
            damageTexts.push(new DamageText(this.x, this.y - 25, `+${heal} HP`, "#2ecc71", 13, true));
            triggerAttackCutscene({
                title: 'JULGAMENTO DIVINO!',
                subtitle: 'Pilar celestial purifica a arena e restaura vida',
                tag: 'PODER RACIAL • CELESTIAL',
                icon: '🌩️',
                color: '#f1c40f',
                durationMs: 560,
                zoom: 1.09
            });
        } else if (this.race === 'ciborgue') {
            this.lastRacialUseTime = now;
            this.currentRacialCooldown = this.raceConfig.cooldown;
            audio.playEmpPulse();
            triggerHaptic([30, 20, 60]);

            const empRadius = this.raceConfig.radius;
            const empDmg = this.raceConfig.damage * this.damageBoost;

            if (shockwaveEffects.length < 12) {
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, empRadius, '#00e5ff', 4.5));
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, empRadius * 0.65, '#ffffff', 3));
            }

            // Destrói projéteis de chefão dentro do raio EMP
            for (let i = bossProjectiles.length - 1; i >= 0; i--) {
                const bp = bossProjectiles[i];
                if (Math.hypot(bp.x - this.x, bp.y - this.y) <= empRadius) {
                    if (particleEffects.length < 40) {
                        particleEffects.push(new Particle(bp.x, bp.y, '#00e5ff', 3, 2.5, 12));
                    }
                    bossProjectiles.splice(i, 1);
                }
            }

            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const e = snapshot[i];
                if (!e || e.isDead) continue;
                const dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < empRadius + e.radius) {
                    e.takeDamage(empDmg, Math.atan2(e.y - this.y, e.x - this.x), 6, true);
                    if (!e.isDead) e.stunTimer = Math.max(e.stunTimer || 0, this.raceConfig.stunFrames);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y);
                if (distB < empRadius + activeBoss.radius) {
                    activeBoss.takeDamage(empDmg * 0.9, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 3, true);
                    activeBoss.isSlowedBySeal = true;
                    activeBoss.sealSlowTimer = Math.max(activeBoss.sealSlowTimer || 0, 90);
                }
            }

            damageTexts.push(new DamageText(this.x, this.y - 35, "⚡ PULSO EMP!", "#00e5ff", 18, true));
            triggerAttackCutscene({
                title: 'SOBRECARGA: PULSO EMP!',
                subtitle: 'Projéteis neutralizados e inimigos paralisados',
                tag: 'PODER RACIAL • CIBORGUE',
                icon: '🤖',
                color: '#00e5ff',
                durationMs: 540,
                zoom: 1.08
            });
        }

        updateHUD();
    }

    takeDamage(amount) {
        if (this.isDashing || this.isImmortal || this.isShadowStepping) return;

        // CONTRA-ATAQUE HUMANO: Bloqueia 100% do golpe e contra-ataca em 360 graus
        if (this.isParrying) {
            this.isParrying = false;
            this.parryTimer = 0;
            this.currentRacialCooldown = this.raceConfig.cooldown; // Recompensa com CD normal de 5.5s
            this.lastRacialUseTime = getGameTime();

            audio.playParrySuccess();
            screenShake = 6;
            triggerHaptic([50, 40, 100]);

            damageTexts.push(new DamageText(this.x, this.y - 45, "⚡ CONTRA-ATAQUE PERFEITO! ⚡", "#f1c40f", 20, true));
            shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 140, '#f1c40f', 5));
            slashVisuals.push(new SlashEffect(this.x, this.y, Math.random() * Math.PI * 2, 140, '#f1c40f'));
            slashVisuals.push(new SlashEffect(this.x, this.y, Math.random() * Math.PI * 2, 140, '#ffffff'));
            triggerAttackCutscene({
                title: 'CONTRA-ATAQUE PERFEITO!',
                subtitle: 'Bloqueio absoluto com retaliação em 360°',
                tag: 'PODER RACIAL • HUMANO',
                icon: '🛡️',
                color: '#3498db',
                durationMs: 520,
                zoom: 1.1
            });

            const counterDmg = this.raceConfig.retaliationDmg * this.damageBoost;
            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const e = snapshot[i];
                if (!e || e.isDead) continue;
                const dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < this.raceConfig.retaliationRadius + e.radius) {
                    e.takeDamage(counterDmg, Math.atan2(e.y - this.y, e.x - this.x), 11, true);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y);
                if (distB < this.raceConfig.retaliationRadius + activeBoss.radius) {
                    activeBoss.takeDamage(counterDmg * 1.15, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 4, true);
                }
            }
            updateHUD();
            return; // Dano totalmente bloqueado!
        }

        let actualDamage = amount * Math.max(0.15, 1 - this.damageReduction);
        if (this.isPaladinAegis) {
            actualDamage *= 0.6;
        }
        triggerHaptic(18);

        // Samurai: Contra-Ataque Instantâneo de 360 Graus
        if (this.equippedHat === 'hat_samurai') {
            audio.playSlash();
            slashVisuals.push(new SlashEffect(this.x, this.y, Math.random() * Math.PI * 2, 130, '#f1c40f'));
            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const e = snapshot[i];
                if (!e || e.isDead) continue;
                const dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < 110) {
                    e.takeDamage(95 * this.damageBoost, Math.atan2(e.y - this.y, e.x - this.x), 10);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y);
                if (distB < 120 + activeBoss.radius) {
                    activeBoss.takeDamage(95 * this.damageBoost, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 5);
                }
            }
        }

        if (this.isMechaMode) {
            this.mechaHp -= actualDamage;
            audio.playHit();
            damageTexts.push(new DamageText(this.x, this.y - 15, `-${Math.round(actualDamage)}`, '#f39c12'));
            if (this.mechaHp <= 0) {
                this.isMechaMode = false;
                this.mechaCharge = 0;
                this.radius = 18;
                damageTexts.push(new DamageText(this.x, this.y - 35, "ROBÔ DESTRUÍDO!", "#e74c3c", 17, true));
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 65, '#e74c3c', 3.5));
            }
        } else {
            this.hp -= actualDamage;
            audio.playHit();
            damageTexts.push(new DamageText(this.x, this.y - 10, `-${Math.round(actualDamage)}`, '#e74c3c'));
            
            // Auréola Celestial: Ressurreição Divina 1x
            if (this.hp <= 0 && this.hasHolyRevive) {
                this.hasHolyRevive = false;
                this.hp = Math.round(this.maxHp * 0.7);
                this.holyImmortalTimer = 3000;
                this.isImmortal = true;
                audio.playHolyChime();
                triggerHaptic([100, 100, 200]);
                damageTexts.push(new DamageText(this.x, this.y - 40, "👼 RESSURREIÇÃO SAGRADA! 👼", "#f1c40f", 20, true));
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 140, '#f1c40f', 5));
            } else if (this.hp <= 0) {
                triggerGameOver();
            }
        }
        updateHUD();
    }

    updateTimers(dt) {
        if (this.isDashing) {
            this.dashTimer -= dt * 16.667;
            if (this.dashTimer <= 0) {
                this.isDashing = false;
                this.dashTimer = 0;
            }
        }

        if (this.isAttacking) {
            this.attackAnimTimer -= dt * 16.667;
            if (this.attackAnimTimer <= 0) {
                this.isAttacking = false;
                this.attackAnimTimer = 0;
            }
        }

        if (this.holyImmortalTimer > 0) {
            this.holyImmortalTimer -= dt * 16.667;
            if (this.holyImmortalTimer <= 0) {
                this.holyImmortalTimer = 0;
                if (!this.isVampireFrenzy) this.isImmortal = false;
            }
        }

        // Contra-Ataque Humano (Guarda ativa)
        if (this.isParrying) {
            this.parryTimer -= (dt * 16.67);
            if (this.parryTimer <= 0) {
                this.isParrying = false;
                this.parryTimer = 0;
                damageTexts.push(new DamageText(this.x, this.y - 25, "❌ ERROU O TEMPO!", "#95a5a6", 13));
                updateHUD();
            }
        }

        // Furtividade do Passo das Sombras (Vampiro)
        if (this.isShadowStepping) {
            this.shadowStepTimer -= dt;
            if (this.shadowStepTimer <= 0) {
                this.isShadowStepping = false;
            }
        }

        // Modo Fogo (Guerreiro)
        if (this.isFireMode) {
            this.fireModeTimer -= (dt / 60);
            if (this.fireModeTimer <= 0) {
                this.isFireMode = false;
                this.fury = 0;
                this.fireModeTimer = 0;
            }
        }

        // 1000 Cortes (Assassino)
        if (this.isThousandSlashes) {
            this.thousandSlashesTimer -= (dt / 60);
            this.slashTick += dt;
            if (this.slashTick >= 3) {
                this.slashTick = 0;
                screenShake = 3.5;
                if (slashVisuals.length < 8) {
                    slashVisuals.push(new SlashEffect(undefined, undefined, undefined, 85 + Math.random() * 50, '#ff3838'));
                }
                const snapshot = [...enemies];
                for (let i = 0; i < snapshot.length; i++) {
                    const enemy = snapshot[i];
                    if (enemy && !enemy.isDead) {
                        enemy.takeDamage(18 * this.damageBoost, Math.random() * Math.PI * 2, 2);
                    }
                }
                if (activeBoss) {
                    activeBoss.takeDamage(22 * this.damageBoost, Math.random() * Math.PI * 2, 1);
                }
            }
            if (this.thousandSlashesTimer <= 0) {
                this.isThousandSlashes = false;
                this.thousandSlashesTimer = 0;
            }
        }

        // Frenesi Vampírico (Vampiro)
        if (this.isVampireFrenzy) {
            this.vampireFrenzyTimer -= (dt / 60);
            this.frenzyTick += dt;
            if (this.frenzyTick >= 3) {
                this.frenzyTick = 0;
                const auraRadius = 110 * this.areaMultiplier;
                const snapshot = [...enemies];
                for (let i = 0; i < snapshot.length; i++) {
                    const enemy = snapshot[i];
                    if (enemy && !enemy.isDead) {
                        const dist = Math.hypot(this.x - enemy.x, this.y - enemy.y);
                        if (dist < auraRadius + enemy.radius) {
                            const lethalDamage = (enemy.isElite ? 110 : 320) * this.damageBoost;
                            enemy.takeDamage(lethalDamage, Math.atan2(enemy.y - this.y, enemy.x - this.x), 12, true);
                            if (clawVisuals.length < 6) {
                                clawVisuals.push(new ClawSlashEffect(enemy.x, enemy.y, Math.random() * Math.PI * 2, 60));
                            }
                        }
                    }
                }
                if (activeBoss) {
                    const distB = Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y);
                    if (distB < auraRadius + activeBoss.radius) {
                        activeBoss.takeDamage(160 * this.damageBoost, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 4, true);
                    }
                }
            }
            if (this.vampireFrenzyTimer <= 0) {
                this.isVampireFrenzy = false;
                this.isImmortal = this.holyImmortalTimer > 0;
                this.vampireFrenzyTimer = 0;
            }
        }

        // Bastião Solar (Paladino)
        if (this.isPaladinAegis) {
            this.paladinAegisTimer -= (dt / 60);
            this.paladinOrbitAngle += 0.085 * dt;
            this.paladinTick += dt;

            // Destrói projéteis inimigos próximos aos escudos orbitais
            const shieldRadius = 78;
            for (let i = bossProjectiles.length - 1; i >= 0; i--) {
                const bp = bossProjectiles[i];
                if (Math.hypot(bp.x - this.x, bp.y - this.y) <= shieldRadius + bp.radius + 8) {
                    if (particleEffects.length < 40) {
                        particleEffects.push(new Particle(bp.x, bp.y, '#f1c40f', 3, 2.5, 10));
                    }
                    bossProjectiles.splice(i, 1);
                }
            }

            if (this.paladinTick >= 20) {
                this.paladinTick = 0;
                const aegisDmg = 28 * this.damageBoost;
                const snapshot = [...enemies];
                for (let i = 0; i < snapshot.length; i++) {
                    const enemy = snapshot[i];
                    if (enemy && !enemy.isDead) {
                        if (Math.hypot(this.x - enemy.x, this.y - enemy.y) < shieldRadius + enemy.radius + 16) {
                            enemy.takeDamage(aegisDmg, Math.atan2(enemy.y - this.y, enemy.x - this.x), 7, false);
                        }
                    }
                }
                if (activeBoss && Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y) < shieldRadius + activeBoss.radius + 16) {
                    activeBoss.takeDamage(aegisDmg, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 2, false);
                }
            }

            if (this.paladinAegisTimer <= 0) {
                this.isPaladinAegis = false;
                this.paladinAegisTimer = 0;
            }
        }

        // Tempestade do Dragão (Samurai)
        if (this.isDragonStorm) {
            this.dragonStormTimer -= (dt / 60);
            this.dragonTick += dt;
            if (this.dragonTick >= 14) {
                this.dragonTick = 0;
                const stormDmg = 34 * this.damageBoost;
                const stormRadius = 115 * this.areaMultiplier;
                const snapshot = [...enemies];
                for (let i = 0; i < snapshot.length; i++) {
                    const enemy = snapshot[i];
                    if (enemy && !enemy.isDead && Math.hypot(this.x - enemy.x, this.y - enemy.y) < stormRadius + enemy.radius) {
                        enemy.takeDamage(stormDmg, Math.atan2(enemy.y - this.y, enemy.x - this.x), 6, true);
                    }
                }
                if (activeBoss && Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y) < stormRadius + activeBoss.radius) {
                    activeBoss.takeDamage(stormDmg, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 2, true);
                }
                if (slashVisuals.length < 10) {
                    slashVisuals.push(new SlashEffect(this.x, this.y, Math.random() * Math.PI * 2, stormRadius * 1.4, '#00cec9'));
                }
            }
            if (this.dragonStormTimer <= 0) {
                this.isDragonStorm = false;
                this.dragonStormTimer = 0;
            }
        }

        // Furtividade do Capuz
        if (this.isShadowStealthed) {
            this.stealthTimer -= dt;
            if (this.stealthTimer <= 0) {
                this.isShadowStealthed = false;
            }
        }

        // Habilidades Periódicas de Chapéus
        this.hatPeriodicTimer += dt;

        // Chifres Demoníacos: Queimadura contínua em área (35 DPS)
        if (this.equippedHat === 'hat_demon') {
            this.demonAuraTimer += dt;
            if (this.demonAuraTimer >= 15) {
                this.demonAuraTimer -= 15;
                const snapshot = [...enemies];
                for (let i = 0; i < snapshot.length; i++) {
                    const e = snapshot[i];
                    if (!e || e.isDead) continue;
                    if (Math.hypot(e.x - this.x, e.y - this.y) < 100) {
                        e.takeDamage(9 * this.damageBoost, Math.atan2(e.y - this.y, e.x - this.x), 1);
                    }
                }
                if (activeBoss && Math.hypot(activeBoss.x - this.x, activeBoss.y - this.y) < 110 + activeBoss.radius) {
                    activeBoss.takeDamage(12 * this.damageBoost, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 1);
                }
            }
        }

        // Chapéu Arcano Estelar: Dispara orbes cósmicos a cada 2.5s
        if (this.equippedHat === 'hat_mage' && this.hatPeriodicTimer >= 150) {
            this.hatPeriodicTimer = 0;
            const target = findNearestEnemy(this.x, this.y);
            if (target) {
                const ang = Math.atan2(target.y - this.y, target.x - this.x);
                projectiles.push(new Projectile(this.x, this.y, ang - 0.2, 9.5, 45 * this.damageBoost, 'fireball'));
                projectiles.push(new Projectile(this.x, this.y, ang + 0.2, 9.5, 45 * this.damageBoost, 'fireball'));
                audio.playShoot();
            }
        }

        // Bicórnio Pirata: Dispara bala de canhão explosiva a cada 5s
        if (this.equippedHat === 'hat_pirate' && this.hatPeriodicTimer >= 300) {
            this.hatPeriodicTimer = 0;
            audio.playExplosion();
            projectiles.push(new Projectile(this.x, this.y, this.angle, 13, 140 * this.damageBoost, 'cannonball', true));
            screenShake = 3;
        }

        // Coroa Imperial: Raio Divino + Ouro Grátis a cada 4s
        if (this.equippedHat === 'hat_crown' && this.hatPeriodicTimer >= 240) {
            this.hatPeriodicTimer = 0;
            if (gameRunning && !gamePaused) {
                playerData.coins += 5;
                runCoinsEarned += 5;
                savePlayerData();
                updateCurrencyDisplays();
            }
            const target = findStrongestEnemy();
            if (target) {
                audio.playHolyChime();
                target.takeDamage(120 * this.damageBoost, Math.random() * Math.PI * 2, 5, true);
                shockwaveEffects.push(new ShockwaveEffect(target.x, target.y, 60, '#f1c40f', 3));
            }
        }
    }

    move(dt) {
        this.updateTimers(dt);

        let dx = 0, dy = 0;

        // Analógico Mobile (Prioridade)
        if (joystickActive) {
            dx += joystickVector.x;
            dy += joystickVector.y;
        }

        // Teclado (computador)
        if (keys['w'] || keys['W'] || keys['ArrowUp']) dy -= 1;
        if (keys['s'] || keys['S'] || keys['ArrowDown']) dy += 1;
        if (keys['a'] || keys['A'] || keys['ArrowLeft']) dx -= 1;
        if (keys['d'] || keys['D'] || keys['ArrowRight']) dx += 1;

        let currentSpeed = (this.isMechaMode ? this.speed * 0.85 : this.speed) * this.speedBoost;
        if (this.isDragonStorm) {
            currentSpeed *= 1.4;
        }
        
        if (this.isVampireFrenzy) {
            currentSpeed *= 2.2;
            if (dashGhosts.length < 8) {
                dashGhosts.push(new DashGhost(this.x, this.y, this.angle, '#ff1744', this.radius));
            }
        }

        if (this.isDashing) {
            this.x += Math.cos(this.dashAngle) * (currentSpeed * this.dashSpeedMultiplier) * dt;
            this.y += Math.sin(this.dashAngle) * (currentSpeed * this.dashSpeedMultiplier) * dt;
            if (dashGhosts.length < 8) {
                dashGhosts.push(new DashGhost(this.x, this.y, this.angle, this.type === 'vampiro' ? '#ff1744' : '#1abc9c', this.radius));
            }
        } else if (dx !== 0 || dy !== 0) {
            const len = Math.hypot(dx, dy);
            const normX = dx / (len > 1 ? len : 1);
            const normY = dy / (len > 1 ? len : 1);
            this.x += normX * currentSpeed * dt;
            this.y += normY * currentSpeed * dt;

            if (!isMouseDown && !isMobileAttacking) {
                this.angle = Math.atan2(dy, dx);
            }

            if (this.type === 'assassino' && Math.random() < 0.15 && dashGhosts.length < 6) {
                dashGhosts.push(new DashGhost(this.x, this.y, this.angle, '#8e44ad', this.radius));
            }
        }

        this.x = Math.max(this.radius, Math.min(canvasWidth - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(canvasHeight - this.radius, this.y));

        // Mira Automática para Celular (prioriza Chefão se vivo)
        if (isMobileAttacking || isMouseDown) {
            const nearestEnemy = activeBoss || findNearestEnemy(this.x, this.y, 520);

            if (nearestEnemy) {
                this.angle = Math.atan2(nearestEnemy.y - this.y, nearestEnemy.x - this.x);
            } else if (isMouseDown) {
                this.angle = Math.atan2(mousePos.y - this.y, mousePos.x - this.x);
            } else if (dx !== 0 || dy !== 0) {
                this.angle = Math.atan2(dy, dx);
            }
        }

        if (this.mana < this.maxMana) {
            this.mana = Math.min(this.maxMana, this.mana + (0.06 * this.manaRegenMultiplier) * dt);
        }
    }

    useAbility() {
        const now = getGameTime();
        // Fúria Nórdica (Elmo Viking): abaixo de 40% HP dá +50% Dano e +30% Vel. Ataque
        const vikingEnraged = (this.equippedHat === 'hat_viking' && this.hp < this.maxHp * 0.4);
        const effectiveAtkSpeed = this.attackSpeedBoost * (vikingEnraged ? 1.3 : 1.0);
        const realCooldown = (this.isMechaMode ? 140 : this.cooldown) / effectiveAtkSpeed;
        if (now - lastAttackTime < realCooldown) return;

        if (!this.isMechaMode && this.mana < this.manaCost) {
            damageTexts.push(new DamageText(this.x, this.y - 18, "Sem Mana!", "#3498db"));
            return;
        }

        if (!this.isMechaMode) {
            this.mana -= this.manaCost;
        }
        lastAttackTime = now;
        updateHUD();

        const isCrit = Math.random() < this.critChance;
        let finalDamage = this.damage * this.damageBoost * (vikingEnraged ? 1.5 : 1.0) * (isCrit ? this.critMultiplier : 1.0);
        
        // Bônus de Golpe Furtivo do Capuz
        if (this.isShadowStealthed) {
            finalDamage *= 2.5;
            this.isShadowStealthed = false;
            damageTexts.push(new DamageText(this.x, this.y - 30, "🗡️ GOLPE DAS SOMBRAS!", "#9b59b6", 18, true));
        }

        if (isCrit) audio.playCrit();

        // CLASSE VAMPIRO
        if (this.type === 'vampiro') {
            audio.playSlash();
            this.isAttacking = true;
            this.attackAnimTimer = 110;
            const baseRadius = 75;
            const attackRadius = baseRadius * this.areaMultiplier;

            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const enemy = snapshot[i];
                if (!enemy || enemy.isDead) continue;
                const dist = Math.hypot(this.x - enemy.x, this.y - enemy.y);
                if (dist < attackRadius + enemy.radius) {
                    const angle = Math.atan2(enemy.y - this.y, enemy.x - this.x);
                    enemy.takeDamage(finalDamage, angle, 8, isCrit, true);
                    
                    const heal = Math.max(1, Math.round(finalDamage * 0.16));
                    this.hp = Math.min(this.maxHp, this.hp + heal);
                    damageTexts.push(new DamageText(this.x, this.y - 12, `+${heal} HP`, '#2ecc71', 11));
                }
            }

            if (activeBoss) {
                const distB = Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y);
                if (distB < attackRadius + activeBoss.radius) {
                    activeBoss.takeDamage(finalDamage, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 3, isCrit);
                    const heal = Math.max(2, Math.round(finalDamage * 0.1));
                    this.hp = Math.min(this.maxHp, this.hp + heal);
                }
            }

            clawVisuals.push(new ClawSlashEffect(this.x + Math.cos(this.angle) * 25, this.y + Math.sin(this.angle) * 25, this.angle, attackRadius * 1.5));
            
            if (particleEffects.length < 35) {
                for (let i = 0; i < 3; i++) {
                    particleEffects.push(new Particle(this.x + Math.cos(this.angle) * 25, this.y + Math.sin(this.angle) * 25, '#ff1744', 3, 2.5, 10));
                }
            }
        }
        else if (this.isMechaMode) {
            audio.playShoot();
            const gunOffset = 18;
            const cos = Math.cos(this.angle);
            const sin = Math.sin(this.angle);
            const xRight = this.x + cos * 20 - sin * gunOffset;
            const yRight = this.y + sin * 20 + cos * gunOffset;
            const xLeft  = this.x + cos * 20 + sin * gunOffset;
            const yLeft  = this.y + sin * 20 - cos * gunOffset;
            
            const spreadAngles = [-0.12, 0, 0.12];
            if (this.extraProjectiles > 0) spreadAngles.push(-0.24, 0.24);

            spreadAngles.forEach(spread => {
                projectiles.push(new Projectile(xRight, yRight, this.angle + spread, 13, finalDamage * 0.75, 'mecha_bullet', isCrit));
                projectiles.push(new Projectile(xLeft, yLeft, this.angle + spread, 13, finalDamage * 0.75, 'mecha_bullet', isCrit));
            });
            screenShake = 2.5;
        }
        else if (this.type === 'guerreiro' || this.type === 'assassino') {
            audio.playSlash();
            this.isAttacking = true;
            this.attackAnimTimer = 120;
            const baseRadius = this.type === 'assassino' ? 58 : (this.isFireMode ? 125 : 68);
            const attackRadius = baseRadius * this.areaMultiplier;
            
            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const enemy = snapshot[i];
                if (!enemy || enemy.isDead) continue;
                const dist = Math.hypot(this.x - enemy.x, this.y - enemy.y);
                if (dist < attackRadius + enemy.radius) {
                    const angle = Math.atan2(enemy.y - this.y, enemy.x - this.x);
                    enemy.takeDamage(finalDamage, angle, 9, isCrit, true);
                }
            }

            if (activeBoss) {
                const distB = Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y);
                if (distB < attackRadius + activeBoss.radius) {
                    activeBoss.takeDamage(finalDamage, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 4, isCrit);
                }
            }

            const slashColor = this.isFireMode ? '#ff4500' : (this.type === 'assassino' ? '#e74c3c' : '#66fcf1');
            slashVisuals.push(new SlashEffect(this.x + Math.cos(this.angle) * 25, this.y + Math.sin(this.angle) * 25, this.angle, attackRadius * 1.6, slashColor));

            if (this.extraProjectiles > 0) {
                slashVisuals.push(new SlashEffect(this.x + Math.cos(this.angle) * 45, this.y + Math.sin(this.angle) * 45, this.angle, attackRadius * 1.2, '#f1c40f'));
            }
        } 
        else if (this.type === 'mago') {
            audio.playShoot();
            projectiles.push(new Projectile(this.x, this.y, this.angle, 9.0, finalDamage, 'fireball', isCrit));
            if (this.extraProjectiles > 0) {
                for (let i = 1; i <= this.extraProjectiles; i++) {
                    projectiles.push(new Projectile(this.x, this.y, this.angle + i * 0.18, 9.0, finalDamage * 0.85, 'fireball', isCrit));
                    projectiles.push(new Projectile(this.x, this.y, this.angle - i * 0.18, 9.0, finalDamage * 0.85, 'fireball', isCrit));
                }
            }
        } 
        else if (this.type === 'atirador') {
            audio.playShoot();
            projectiles.push(new Projectile(this.x, this.y, this.angle - 0.08, 12, finalDamage, 'arrow', isCrit));
            projectiles.push(new Projectile(this.x, this.y, this.angle + 0.08, 12, finalDamage, 'arrow', isCrit));
            if (this.extraProjectiles > 0) {
                for (let i = 1; i <= this.extraProjectiles; i++) {
                    projectiles.push(new Projectile(this.x, this.y, this.angle + 0.18 * i, 12, finalDamage, 'arrow', isCrit));
                    projectiles.push(new Projectile(this.x, this.y, this.angle - 0.18 * i, 12, finalDamage, 'arrow', isCrit));
                }
            }
        }
        else if (this.type === 'paladino') {
            audio.playSlash();
            this.isAttacking = true;
            this.attackAnimTimer = 130;
            const attackRadius = 80 * this.areaMultiplier;
            let hitAny = false;

            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const enemy = snapshot[i];
                if (!enemy || enemy.isDead) continue;
                const dist = Math.hypot(this.x - enemy.x, this.y - enemy.y);
                if (dist < attackRadius + enemy.radius) {
                    hitAny = true;
                    enemy.takeDamage(finalDamage, Math.atan2(enemy.y - this.y, enemy.x - this.x), 10, isCrit, true);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y);
                if (distB < attackRadius + activeBoss.radius) {
                    hitAny = true;
                    activeBoss.takeDamage(finalDamage, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 4, isCrit);
                }
            }
            if (hitAny) {
                const heal = Math.max(2, Math.round(this.maxHp * 0.04));
                this.hp = Math.min(this.maxHp, this.hp + heal);
            }
            if (shockwaveEffects.length < 10) {
                shockwaveEffects.push(new ShockwaveEffect(this.x + Math.cos(this.angle) * 20, this.y + Math.sin(this.angle) * 20, attackRadius * 0.9, '#f1c40f', 3));
            }
            slashVisuals.push(new SlashEffect(this.x + Math.cos(this.angle) * 26, this.y + Math.sin(this.angle) * 26, this.angle, attackRadius * 1.5, '#f1c40f'));
        }
        else if (this.type === 'necromante') {
            audio.playShoot();
            projectiles.push(new Projectile(this.x, this.y, this.angle, 10.5, finalDamage, 'necrotic', isCrit));
            if (this.extraProjectiles > 0) {
                for (let i = 1; i <= this.extraProjectiles; i++) {
                    projectiles.push(new Projectile(this.x, this.y, this.angle + i * 0.16, 10.5, finalDamage * 0.85, 'necrotic', isCrit));
                    projectiles.push(new Projectile(this.x, this.y, this.angle - i * 0.16, 10.5, finalDamage * 0.85, 'necrotic', isCrit));
                }
            }
        }
        else if (this.type === 'samurai') {
            audio.playSlash();
            this.isAttacking = true;
            this.attackAnimTimer = 110;
            const attackRadius = 75 * this.areaMultiplier;

            const snapshot = [...enemies];
            for (let i = 0; i < snapshot.length; i++) {
                const enemy = snapshot[i];
                if (!enemy || enemy.isDead) continue;
                const dist = Math.hypot(this.x - enemy.x, this.y - enemy.y);
                if (dist < attackRadius + enemy.radius) {
                    enemy.takeDamage(finalDamage, Math.atan2(enemy.y - this.y, enemy.x - this.x), 8, isCrit, true);
                }
            }
            if (activeBoss) {
                const distB = Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y);
                if (distB < attackRadius + activeBoss.radius) {
                    activeBoss.takeDamage(finalDamage, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 4, isCrit);
                }
            }
            slashVisuals.push(new SlashEffect(this.x + Math.cos(this.angle) * 25, this.y + Math.sin(this.angle) * 25, this.angle, attackRadius * 1.55, '#00cec9'));

            // Onda cortante frontal (ou leque triplo na Tempestade do Dragão)
            const waveDmg = finalDamage * 0.72;
            projectiles.push(new Projectile(this.x, this.y, this.angle, 11.5, waveDmg, 'wind_slash', isCrit));
            if (this.isDragonStorm || this.extraProjectiles > 0) {
                const count = (this.isDragonStorm ? 1 : 0) + this.extraProjectiles;
                for (let i = 1; i <= count; i++) {
                    projectiles.push(new Projectile(this.x, this.y, this.angle + 0.22 * i, 11.5, waveDmg * 0.85, 'wind_slash', isCrit));
                    projectiles.push(new Projectile(this.x, this.y, this.angle - 0.22 * i, 11.5, waveDmg * 0.85, 'wind_slash', isCrit));
                }
            }
        }
    }

    restoreManaOnKill() {
        const amount = this.maxMana * 0.35;
        this.mana = Math.min(this.maxMana, this.mana + amount);
        
        let totalHealPct = this.lifestealPct;
        if (this.type === 'vampiro') totalHealPct += 0.06;

        if (totalHealPct > 0) {
            const heal = Math.round(this.maxHp * totalHealPct);
            this.hp = Math.min(this.maxHp, this.hp + heal);
            damageTexts.push(new DamageText(this.x, this.y - 12, `+${heal} HP`, '#2ecc71', 12));
        }
        updateHUD();
    }

    draw(targetCtx = ctx, isPreview = false) {
        // Mira Laser Cyber Visor
        if (!isPreview && this.equippedHat === 'hat_cyber_visor') {
            const target = findNearestEnemy(this.x, this.y);
            if (target) {
                targetCtx.save();
                targetCtx.strokeStyle = 'rgba(0, 206, 201, 0.45)';
                targetCtx.lineWidth = 1.5;
                targetCtx.setLineDash([4, 4]);
                targetCtx.beginPath();
                targetCtx.moveTo(this.x, this.y);
                targetCtx.lineTo(target.x, target.y);
                targetCtx.stroke();
                targetCtx.restore();
            }
        }

        // Aura Infernal dos Chifres Demoníacos
        if (!isPreview && this.equippedHat === 'hat_demon') {
            targetCtx.save();
            targetCtx.strokeStyle = 'rgba(231, 76, 60, 0.35)';
            targetCtx.lineWidth = 1.5;
            targetCtx.beginPath();
            targetCtx.arc(this.x, this.y, 95, 0, Math.PI * 2);
            targetCtx.stroke();
            targetCtx.restore();
        }

        targetCtx.save();
        targetCtx.translate(this.x, this.y);
        targetCtx.rotate(this.angle);

        if (this.isVampireFrenzy) {
            targetCtx.save();
            targetCtx.strokeStyle = '#ff1744';
            targetCtx.lineWidth = 3;
            targetCtx.beginPath();
            targetCtx.arc(0, 0, this.radius + 15, 0, Math.PI * 2);
            targetCtx.stroke();
            targetCtx.fillStyle = 'rgba(255, 23, 68, 0.22)';
            targetCtx.fill();
            targetCtx.restore();
        }

        if (this.isPaladinAegis && !isPreview) {
            targetCtx.save();
            targetCtx.rotate(-this.angle + this.paladinOrbitAngle);
            targetCtx.strokeStyle = 'rgba(241, 196, 15, 0.45)';
            targetCtx.lineWidth = 2;
            targetCtx.beginPath();
            targetCtx.arc(0, 0, 78, 0, Math.PI * 2);
            targetCtx.stroke();
            for (let s = 0; s < 3; s++) {
                const a = (Math.PI * 2 / 3) * s;
                const sx = Math.cos(a) * 78;
                const sy = Math.sin(a) * 78;
                targetCtx.fillStyle = '#f1c40f';
                targetCtx.beginPath();
                targetCtx.arc(sx, sy, 10, 0, Math.PI * 2);
                targetCtx.fill();
                targetCtx.strokeStyle = '#ffffff';
                targetCtx.lineWidth = 2;
                targetCtx.stroke();
            }
            targetCtx.restore();
        }

        if (this.isDragonStorm) {
            targetCtx.save();
            targetCtx.strokeStyle = '#00cec9';
            targetCtx.lineWidth = 3;
            targetCtx.beginPath();
            targetCtx.arc(0, 0, this.radius + 14, 0, Math.PI * 2);
            targetCtx.stroke();
            targetCtx.fillStyle = 'rgba(0, 206, 201, 0.18)';
            targetCtx.fill();
            targetCtx.restore();
        }

        if (this.isMechaMode) {
            targetCtx.beginPath();
            targetCtx.arc(0, 0, this.radius, 0, Math.PI * 2);
            targetCtx.fillStyle = '#2c3e50';
            targetCtx.fill();
            targetCtx.lineWidth = 3;
            targetCtx.strokeStyle = '#f1c40f';
            targetCtx.stroke();

            targetCtx.beginPath();
            targetCtx.arc(0, 0, 14, 0, Math.PI * 2);
            targetCtx.fillStyle = '#e67e22';
            targetCtx.fill();

            targetCtx.fillStyle = '#7f8c8d';
            targetCtx.fillRect(12, 13, 28, 10);
            targetCtx.fillRect(12, -23, 28, 10);
            targetCtx.fillStyle = '#e74c3c';
            targetCtx.fillRect(40, 15, 4, 6);
            targetCtx.fillRect(40, -21, 4, 6);
        } else {
            if (this.isAttacking && this.type === 'guerreiro') {
                targetCtx.beginPath();
                targetCtx.arc(0, 0, (this.isFireMode ? 125 : 68) * this.areaMultiplier, 0, Math.PI * 2);
                targetCtx.fillStyle = this.isFireMode ? 'rgba(230, 126, 34, 0.4)' : 'rgba(102, 252, 241, 0.22)';
                targetCtx.fill();
            }

            let classColor = '#34495e';
            let outlineColor = '#ffffff';

            if (this.type === 'guerreiro') classColor = '#2c3e50';
            if (this.type === 'mago') classColor = '#3b2875';
            if (this.type === 'atirador') classColor = '#16a085';
            if (this.type === 'assassino') classColor = '#1e272e';
            if (this.type === 'vampiro') {
                classColor = '#3a0d14';
                outlineColor = '#ff1744';
            }
            if (this.type === 'paladino') {
                classColor = '#5d4a1f';
                outlineColor = '#f1c40f';
            }
            if (this.type === 'necromante') {
                classColor = '#102820';
                outlineColor = '#00e676';
            }
            if (this.type === 'samurai') {
                classColor = '#142a38';
                outlineColor = '#00cec9';
            }

            targetCtx.beginPath();
            targetCtx.arc(0, 0, this.radius, 0, Math.PI * 2);
            targetCtx.fillStyle = classColor;
            targetCtx.fill();
            targetCtx.lineWidth = 2.5;
            targetCtx.strokeStyle = outlineColor;
            targetCtx.stroke();

            if (this.type === 'vampiro') {
                targetCtx.fillStyle = '#ff1744';
                targetCtx.fillRect(10, 4, 12, 3);
                targetCtx.fillRect(10, -7, 12, 3);
                targetCtx.fillStyle = '#ffffff';
                targetCtx.fillRect(9, 2, 2, 3);
                targetCtx.fillRect(13, 2, 2, 3);
            } else {
                targetCtx.fillStyle = '#bdc3c7';
                targetCtx.fillRect(10, 4, 14, 4);
                targetCtx.fillStyle = '#ffffff';
                targetCtx.fillRect(8, -2, 6, 4);
            }

            // Barreira de Bloqueio do Humano
            if (this.isParrying) {
                targetCtx.save();
                targetCtx.beginPath();
                targetCtx.arc(0, 0, this.radius + 12, 0, Math.PI * 2);
                targetCtx.strokeStyle = '#f1c40f';
                targetCtx.lineWidth = 3;
                targetCtx.setLineDash([8, 6]);
                targetCtx.stroke();
                targetCtx.fillStyle = 'rgba(241, 196, 15, 0.25)';
                targetCtx.fill();
                targetCtx.restore();
            }

            // Traços Visuais de Raça no Campeão
            if (this.race === 'humano') {
                targetCtx.fillStyle = '#95a5a6';
                targetCtx.fillRect(-14, -14, 5, 8);
                targetCtx.fillRect(-14, 6, 5, 8);
            } else if (this.race === 'elfo') {
                targetCtx.fillStyle = '#2ecc71';
                targetCtx.beginPath();
                targetCtx.moveTo(-4, -this.radius);
                targetCtx.lineTo(-14, -this.radius - 8);
                targetCtx.lineTo(-8, -this.radius + 4);
                targetCtx.closePath();
                targetCtx.fill();

                targetCtx.beginPath();
                targetCtx.moveTo(-4, this.radius);
                targetCtx.lineTo(-14, this.radius + 8);
                targetCtx.lineTo(-8, this.radius - 4);
                targetCtx.closePath();
                targetCtx.fill();
            } else if (this.race === 'vampiro') {
                targetCtx.fillStyle = '#ff1744';
                targetCtx.beginPath();
                targetCtx.arc(6, -4, 2.5, 0, Math.PI * 2);
                targetCtx.arc(6, 4, 2.5, 0, Math.PI * 2);
                targetCtx.fill();
            } else if (this.race === 'demonio') {
                targetCtx.fillStyle = '#1a0003';
                targetCtx.beginPath();
                targetCtx.moveTo(-4, -10);
                targetCtx.lineTo(6, -20);
                targetCtx.lineTo(0, -8);
                targetCtx.closePath();
                targetCtx.fill();
                targetCtx.beginPath();
                targetCtx.moveTo(-4, 10);
                targetCtx.lineTo(6, 20);
                targetCtx.lineTo(0, 8);
                targetCtx.closePath();
                targetCtx.fill();
                targetCtx.fillStyle = '#ff3838';
                targetCtx.fillRect(7, -4, 3, 2);
                targetCtx.fillRect(7, 2, 3, 2);
            } else if (this.race === 'celestial') {
                targetCtx.fillStyle = 'rgba(241, 196, 15, 0.85)';
                targetCtx.beginPath();
                targetCtx.moveTo(-6, -this.radius + 2);
                targetCtx.lineTo(-22, -this.radius - 12);
                targetCtx.lineTo(-14, -4);
                targetCtx.closePath();
                targetCtx.fill();
                targetCtx.beginPath();
                targetCtx.moveTo(-6, this.radius - 2);
                targetCtx.lineTo(-22, this.radius + 12);
                targetCtx.lineTo(-14, 4);
                targetCtx.closePath();
                targetCtx.fill();
                targetCtx.strokeStyle = '#ffffff';
                targetCtx.lineWidth = 1.5;
                targetCtx.beginPath();
                targetCtx.arc(0, 0, this.radius + 5, -0.7, 0.7);
                targetCtx.stroke();
            } else if (this.race === 'ciborgue') {
                targetCtx.fillStyle = '#00e5ff';
                targetCtx.fillRect(6, -8, 9, 16);
                targetCtx.fillStyle = '#ffffff';
                targetCtx.fillRect(10, -5, 4, 10);
                targetCtx.strokeStyle = '#00e5ff';
                targetCtx.lineWidth = 2;
                targetCtx.beginPath();
                targetCtx.arc(-8, 0, 5, 0, Math.PI * 2);
                targetCtx.stroke();
            }

            this.drawHat(targetCtx, this.equippedHat);
        }

        targetCtx.restore();
    }

    drawHat(targetCtx, hatId) {
        const hat = SHOP_HATS.find(h => h.id === hatId);
        if (!hat || hat.type === 'none') return;

        targetCtx.save();
        if (hat.type === 'bandana') {
            targetCtx.fillStyle = hat.color;
            targetCtx.fillRect(-12, -11, 24, 7);
            targetCtx.beginPath();
            targetCtx.moveTo(-12, -8);
            targetCtx.lineTo(-24, -4);
            targetCtx.lineTo(-20, -12);
            targetCtx.closePath();
            targetCtx.fill();
        } 
        else if (hat.type === 'cowboy') {
            targetCtx.fillStyle = hat.color;
            targetCtx.beginPath();
            targetCtx.ellipse(0, -9, 22, 9, 0, 0, Math.PI * 2);
            targetCtx.fill();
            targetCtx.fillStyle = '#5d4037';
            targetCtx.beginPath();
            targetCtx.arc(0, -13, 11, Math.PI, 0);
            targetCtx.fill();
            targetCtx.fillStyle = '#f1c40f';
            targetCtx.fillRect(-10, -12, 20, 3);
        } 
        else if (hat.type === 'hood') {
            targetCtx.fillStyle = hat.color;
            targetCtx.beginPath();
            targetCtx.arc(0, -2, this.radius + 3, Math.PI * 0.75, Math.PI * 2.25);
            targetCtx.fill();
            targetCtx.fillStyle = '#66fcf1';
            targetCtx.fillRect(6, -3, 6, 3);
        } 
        else if (hat.type === 'wizard') {
            targetCtx.fillStyle = hat.color;
            targetCtx.beginPath();
            targetCtx.ellipse(0, -7, 22, 7, 0, 0, Math.PI * 2);
            targetCtx.fill();
            targetCtx.beginPath();
            targetCtx.moveTo(-14, -7);
            targetCtx.lineTo(2, -32);
            targetCtx.lineTo(14, -7);
            targetCtx.closePath();
            targetCtx.fill();
            targetCtx.fillStyle = '#f1c40f';
            targetCtx.beginPath();
            targetCtx.arc(0, -16, 4, 0, Math.PI * 2);
            targetCtx.fill();

            // Anéis orbitais cósmicos
            targetCtx.strokeStyle = 'rgba(108, 92, 231, 0.6)';
            targetCtx.lineWidth = 1.5;
            targetCtx.beginPath();
            targetCtx.ellipse(0, -16, 16, 5, 0.4, 0, Math.PI * 2);
            targetCtx.stroke();
        } 
        else if (hat.type === 'pirate') {
            targetCtx.fillStyle = hat.color;
            targetCtx.beginPath();
            targetCtx.moveTo(-20, -6);
            targetCtx.lineTo(0, -24);
            targetCtx.lineTo(20, -6);
            targetCtx.lineTo(0, -10);
            targetCtx.closePath();
            targetCtx.fill();
            targetCtx.strokeStyle = '#f1c40f';
            targetCtx.lineWidth = 1.5;
            targetCtx.stroke();
        } 
        else if (hat.type === 'viking') {
            targetCtx.fillStyle = '#7f8c8d';
            targetCtx.fillRect(-15, -12, 30, 7);
            targetCtx.fillStyle = '#f5f6fa';
            targetCtx.beginPath();
            targetCtx.moveTo(-15, -10);
            targetCtx.quadraticCurveTo(-26, -22, -18, -26);
            targetCtx.lineTo(-13, -12);
            targetCtx.closePath();
            targetCtx.fill();
            targetCtx.beginPath();
            targetCtx.moveTo(15, -10);
            targetCtx.quadraticCurveTo(26, -22, 18, -26);
            targetCtx.lineTo(13, -12);
            targetCtx.closePath();
            targetCtx.fill();
        } 
        else if (hat.type === 'visor') {
            targetCtx.fillStyle = '#00cec9';
            targetCtx.fillRect(4, -7, 14, 6);
        } 
        else if (hat.type === 'samurai') {
            targetCtx.fillStyle = hat.color;
            targetCtx.fillRect(-16, -11, 32, 6);
            targetCtx.strokeStyle = '#f1c40f';
            targetCtx.lineWidth = 3.5;
            targetCtx.beginPath();
            targetCtx.arc(0, -18, 10, 0.2 * Math.PI, 0.8 * Math.PI, true);
            targetCtx.stroke();
        } 
        else if (hat.type === 'demon') {
            targetCtx.fillStyle = '#c0392b';
            targetCtx.beginPath();
            targetCtx.moveTo(-12, -8);
            targetCtx.quadraticCurveTo(-24, -28, -8, -26);
            targetCtx.lineTo(-6, -10);
            targetCtx.closePath();
            targetCtx.fill();
            targetCtx.beginPath();
            targetCtx.moveTo(12, -8);
            targetCtx.quadraticCurveTo(24, -28, 8, -26);
            targetCtx.lineTo(6, -10);
            targetCtx.closePath();
            targetCtx.fill();
        } 
        else if (hat.type === 'halo') {
            targetCtx.strokeStyle = '#f1c40f';
            targetCtx.lineWidth = 3;
            targetCtx.beginPath();
            targetCtx.ellipse(0, -22, 16, 6, 0, 0, Math.PI * 2);
            targetCtx.stroke();
        } 
        else if (hat.type === 'crown') {
            targetCtx.fillStyle = '#f1c40f';
            targetCtx.beginPath();
            targetCtx.moveTo(-14, -9);
            targetCtx.lineTo(-14, -22);
            targetCtx.lineTo(-7, -15);
            targetCtx.lineTo(0, -25);
            targetCtx.lineTo(7, -15);
            targetCtx.lineTo(14, -22);
            targetCtx.lineTo(14, -9);
            targetCtx.closePath();
            targetCtx.fill();
        }
        targetCtx.restore();
    }
}

/* ----------------------------------------------------
   CLASSE DE INIMIGOS COMUNS
---------------------------------------------------- */
class Enemy {
    constructor(isFast = false, isElite = false, isCreeper = false) {
        this.isElite = isElite;
        this.isFast = isFast;
        this.isCreeper = isCreeper;
        this.radius = isElite ? 26 : (isFast ? 13 : (isCreeper ? 15 : 17));

        if (Math.random() < 0.5) {
            this.x = Math.random() < 0.5 ? -30 : canvasWidth + 30;
            this.y = Math.random() * canvasHeight;
        } else {
            this.x = Math.random() * canvasWidth;
            this.y = Math.random() < 0.5 ? -30 : canvasHeight + 30;
        }

        let baseHp = isElite ? 240 : (isFast ? 42 : (isCreeper ? 50 : 80));
        let baseSpeed = isElite ? 1.6 : (isFast ? 2.8 : (isCreeper ? 2.2 : 1.5));

        this.hp = Math.round(baseHp * enemyHpMultiplier);
        this.maxHp = this.hp;
        this.speed = baseSpeed * enemySpeedMultiplier;

        this.damage = isElite ? 28 : (isFast ? 10 : (isCreeper ? 45 : 16));
        this.color = isElite ? '#8e44ad' : (isCreeper ? '#f1c40f' : (isFast ? '#e67e22' : '#c0392b'));
        
        this.lastHit = 0;
        this.knockbackX = 0;
        this.knockbackY = 0;
        this.hitFlash = 0;
        this.isTrapped = false;
        this.trappedTimer = 0;
        this.stunTimer = 0;
        this.isDead = false;
    }

    takeDamage(amount, angle, knockbackForce = 6, isCrit = false, fromPlayerAttack = false) {
        if (this.isDead) return;
        this.hp -= amount;
        this.hitFlash = 4;
        this.knockbackX = Math.cos(angle) * (this.isElite ? knockbackForce * 0.35 : knockbackForce);
        this.knockbackY = Math.sin(angle) * (this.isElite ? knockbackForce * 0.35 : knockbackForce);
        if (fromPlayerAttack && player && player.equippedHat === 'hat_cyber_visor') {
            this.stunTimer = Math.max(this.stunTimer, this.isElite ? 12 : 22);
        }
        
        const damageColor = isCrit ? "#f1c40f" : "#ff4d4d";
        const displayTxt = isCrit ? `💥 ${Math.round(amount)}` : `${Math.round(amount)}`;
        damageTexts.push(new DamageText(this.x, this.y - 12, displayTxt, damageColor, this.isElite ? 15 : 13, isCrit));

        if (particleEffects.length < 35) {
            for (let i = 0; i < 2; i++) {
                particleEffects.push(new Particle(this.x, this.y, isCrit ? '#f1c40f' : '#e74c3c', 2.8, 2.2, 10));
            }
        }

        if (this.hp <= 0) {
            this.die();
        }
    }

    die() {
        if (this.isDead) return;
        this.isDead = true;
        const idx = enemies.indexOf(this);
        if (idx > -1) {
            enemies.splice(idx, 1);
            score += 1;
            waveEnemiesKilled += 1;
            playerData.totalKills += 1;

            if (player) {
                player.restoreManaOnKill();
                player.addSpecialCharge(this.isElite ? 35 : 14);

                if (player.corpseExplosionLevel > 0) {
                    const explosionDmg = 65 * player.corpseExplosionLevel * player.damageBoost;
                    audio.playExplosion();
                    if (shockwaveEffects.length < 10) {
                        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 75, '#e67e22', 3.5));
                    }
                    const snapshot = [...enemies];
                    for (let i = 0; i < snapshot.length; i++) {
                        const other = snapshot[i];
                        if (!other || other.isDead) continue;
                        const d = Math.hypot(this.x - other.x, this.y - other.y);
                        if (d < 75) {
                            other.takeDamage(explosionDmg, Math.atan2(other.y - this.y, other.x - this.x), 7);
                        }
                    }
                    if (activeBoss) {
                        if (Math.hypot(this.x - activeBoss.x, this.y - activeBoss.y) < 80 + activeBoss.radius) {
                            activeBoss.takeDamage(explosionDmg, Math.atan2(activeBoss.y - this.y, activeBoss.x - this.x), 2);
                        }
                    }
                }
            }

            if (shockwaveEffects.length < 10) {
                shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, this.radius * 2, this.color, 2.5));
            }
            
            if (particleEffects.length < 35) {
                for (let i = 0; i < (this.isElite ? 7 : 4); i++) {
                    particleEffects.push(new Particle(this.x, this.y, this.color, 3.5, 2.5, 12));
                }
            }
            
            dropPickups.push(new DropPickup(this.x, this.y, 'coin'));
            if (this.isElite || Math.random() < 0.25) {
                dropPickups.push(new DropPickup(this.x + 10, this.y, 'coin'));
            }
            if (Math.random() < 0.14) {
                dropPickups.push(new DropPickup(this.x - 10, this.y, 'heal'));
            }
            if (Math.random() < 0.14) {
                dropPickups.push(new DropPickup(this.x, this.y + 10, 'mana'));
            }

            checkWaveProgress();
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        ctx.fillStyle = '#c0392b';
        ctx.fillRect(-14, -this.radius - 7, 28, 3.5);
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(-14, -this.radius - 7, Math.max(0, (this.hp / this.maxHp) * 28), 3.5);

        if (this.isElite) {
            ctx.strokeStyle = '#f1c40f';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 4, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);

        if (this.hitFlash > 0) {
            ctx.fillStyle = '#ffffff';
            this.hitFlash--;
        } else {
            ctx.fillStyle = this.color;
        }
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#000000';
        ctx.stroke();

        if (this.isCreeper) {
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(-3, -3, 6, 6);
        }

        if (this.trappedTimer && this.trappedTimer > 0) {
            ctx.strokeStyle = '#2ecc71';
            ctx.lineWidth = 2.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (this.stunTimer && this.stunTimer > 0) {
            ctx.strokeStyle = '#00cec9';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 3, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.restore();
    }

    update(dt) {
        if (!player || this.isDead) return;

        // Efeito da Prisão Arcana (Elfo): Monstros presos não se movem nem atacam
        if (this.trappedTimer && this.trappedTimer > 0) {
            this.trappedTimer -= dt;
            if (particleEffects.length < 35 && Math.random() < 0.25) {
                particleEffects.push(new Particle(this.x, this.y, '#2ecc71', 2, 1.5, 8));
            }
            return;
        }

        // Atordoamento do Visor Cyber
        if (this.stunTimer && this.stunTimer > 0) {
            this.stunTimer -= dt;
            return;
        }

        if (Math.abs(this.knockbackX) > 0.1 || Math.abs(this.knockbackY) > 0.1) {
            this.x += this.knockbackX * dt;
            this.y += this.knockbackY * dt;
            this.knockbackX *= Math.pow(0.82, dt);
            this.knockbackY *= Math.pow(0.82, dt);
            return;
        }

        let target = player;
        let minDist = Math.hypot(player.x - this.x, player.y - this.y);
        let targetType = 'player';
        let targetIndex = -1;

        shadowMinions.forEach((sm, idx) => {
            const dist = Math.hypot(sm.x - this.x, sm.y - this.y);
            if (dist < minDist) {
                minDist = dist;
                target = sm;
                targetType = 'shadow';
                targetIndex = idx;
            }
        });

        const angle = Math.atan2(target.y - this.y, target.x - this.x);
        this.x += Math.cos(angle) * this.speed * dt;
        this.y += Math.sin(angle) * this.speed * dt;

        if (minDist < target.radius + this.radius) {
            const now = getGameTime();
            if (now - this.lastHit > 750) {
                this.lastHit = now;
                if (targetType === 'player') {
                    player.takeDamage(this.damage);
                } else if (shadowMinions[targetIndex]) {
                    shadowMinions[targetIndex].takeDamage(this.damage);
                }

                if (this.isCreeper) {
                    audio.playExplosion();
                    if (shockwaveEffects.length < 10) {
                        shockwaveEffects.push(new ShockwaveEffect(this.x, this.y, 55, '#f1c40f', 3));
                    }
                    this.die();
                }
            }
        }
    }
}

/* ----------------------------------------------------
   GERENCIADOR DE ONDAS E ENCONTRO COM CHEFÃO
---------------------------------------------------- */
function checkWaveProgress() {
    const waveBar = document.getElementById('wave-bar');
    const waveText = document.getElementById('wave-progress-text');
    const leftText = document.getElementById('wave-enemies-left');
    
    if (activeBoss) {
        if (waveText) waveText.innerText = "CHEFÃO!";
        if (leftText) leftText.innerText = "1";
        if (waveBar) waveBar.style.width = `100%`;
        return;
    }

    const remaining = Math.max(0, ENEMIES_PER_WAVE - waveEnemiesKilled);
    const pct = Math.min(100, (waveEnemiesKilled / ENEMIES_PER_WAVE) * 100);
    
    if (waveBar) waveBar.style.width = `${pct}%`;
    if (waveText) waveText.innerText = `${waveEnemiesKilled}/${ENEMIES_PER_WAVE}`;
    if (leftText) leftText.innerText = `${remaining}`;

    // Quando todos os 50 monstros são aniquilados, o CHEFÃO DA ONDA É INVOCADO!
    if (waveEnemiesKilled >= ENEMIES_PER_WAVE && enemies.length === 0 && !activeBoss && !isUpgradingWave) {
        triggerBossEncounter();
    }
}

function triggerBossEncounter() {
    activeBoss = new Boss(waveLevel);
    audio.playBossAlert();
    triggerHaptic([80, 50, 80, 50, 200]);
    screenShake = 9;

    // Exibe Banner de Alerta de Chefão
    const banner = document.getElementById('boss-warning-banner');
    const sub = document.getElementById('boss-warning-sub');
    if (sub) sub.innerText = `O ${activeBoss.name} entrou na arena!`;
    if (banner) {
        banner.classList.remove('hidden');
        if (bossWarningTimeout) clearTimeout(bossWarningTimeout);
        bossWarningTimeout = setTimeout(() => {
            banner.classList.add('hidden');
            bossWarningTimeout = null;
        }, 2800);
    }

    // Configura e Exibe Barra Superior de Chefão
    const bossBar = document.getElementById('boss-hud-bar');
    const bossIcon = document.getElementById('boss-hud-icon');
    const bossTitle = document.getElementById('boss-hud-title');
    const phaseBadge = document.getElementById('boss-phase-badge');

    if (bossIcon) bossIcon.innerText = activeBoss.icon;
    if (bossTitle) bossTitle.innerText = activeBoss.name;
    if (phaseBadge) phaseBadge.innerText = "FASE 1";
    activeBoss.updateBossHUD();

    if (bossBar) {
        bossBar.classList.remove('hidden');
        bossBar.classList.remove('enraged');
    }
}

function triggerWaveUpgrade() {
    if (!gameRunning || isUpgradingWave) return;
    isUpgradingWave = true;
    gamePaused = true;
    pauseGameClock();
    resetInputState();
    audio.playLevelUp();
    triggerHaptic([40, 60, 100]);

    const subtitleEl = document.getElementById('upgrade-modal-subtitle');
    if (subtitleEl) {
        subtitleEl.innerText = `Onda ${waveLevel} e seu Chefão foram Vencidos! Escolha seu poder para a Onda ${waveLevel + 1}:`;
    }
    renderUpgradeCards();
    const modalEl = document.getElementById('upgrade-cards-modal');
    if (modalEl) modalEl.classList.remove('hidden');
}

function renderUpgradeCards() {
    const container = document.getElementById('cards-grid-container');
    if (!container) return;
    container.innerHTML = '';

    const shuffled = [...UPGRADE_CARDS_POOL].sort(() => 0.5 - Math.random());
    const chosenCards = shuffled.slice(0, 3);

    chosenCards.forEach(card => {
        const cardEl = document.createElement('div');
        cardEl.className = `upgrade-card card-${card.rarity}`;
        
        let rarityLabel = 'Comum';
        let rarityColor = '#3498db';
        if (card.rarity === 'rare') { rarityLabel = 'Raro'; rarityColor = '#9b59b6'; }
        if (card.rarity === 'epic') { rarityLabel = 'Épico'; rarityColor = '#e67e22'; }
        if (card.rarity === 'legend') { rarityLabel = 'Lendário'; rarityColor = '#f1c40f'; }

        const currentCount = (player && player.acquiredUpgrades[card.id]) ? player.acquiredUpgrades[card.id] : 0;
        const levelBadge = currentCount > 0 ? `<div style="font-size:0.65rem; color:var(--cyan-bright); margin-bottom:4px;">Nível: ${currentCount} ➔ ${currentCount+1}</div>` : '';

        cardEl.innerHTML = `
            <div class="card-rarity-badge" style="background:${rarityColor}22; color:${rarityColor}; border:1px solid ${rarityColor};">${rarityLabel}</div>
            <div class="card-icon">${card.icon}</div>
            <div class="card-title">${card.name}</div>
            ${levelBadge}
            <div class="card-desc">${card.desc}</div>
            <button class="card-btn">Escolher Habilidade</button>
        `;

        cardEl.onclick = () => selectUpgradeCard(card);
        container.appendChild(cardEl);
    });
}

function selectUpgradeCard(card) {
    if (!isUpgradingWave) return;
    isUpgradingWave = false;

    audio.playCardSelect();
    triggerHaptic(25);

    if (player) {
        card.apply(player);
        player.acquiredUpgrades[card.id] = (player.acquiredUpgrades[card.id] || 0) + 1;
    }

    const modalEl = document.getElementById('upgrade-cards-modal');
    if (modalEl) modalEl.classList.add('hidden');
    
    waveLevel++;
    waveEnemiesSpawned = 0;
    waveEnemiesKilled = 0;
    activeBoss = null;
    enemyHpMultiplier += 0.22;
    enemySpeedMultiplier += 0.06;

    const diffEl = document.getElementById('difficulty-text');
    if (diffEl) diffEl.innerText = waveLevel;

    showBannerNotification(`🌊 ONDA ${waveLevel} INICIADA! (50 Monstros + Chefão)`);
    renderActiveUpgradesHUD();
    updateHUD();

    if (cardUnpauseTimeout) clearTimeout(cardUnpauseTimeout);
    cardUnpauseTimeout = setTimeout(() => {
        cardUnpauseTimeout = null;
        if (gameRunning) {
            gamePaused = false;
            resumeGameClock();
            lastFrameTime = performance.now();
        }
    }, 350);
}

function renderActiveUpgradesHUD() {
    const bar = document.getElementById('active-upgrades-bar');
    const pauseList = document.getElementById('pause-upgrades-list');
    if (!bar) return;

    bar.innerHTML = '';
    let pauseHtml = '<strong>Melhorias Ativas:</strong><br>';

    if (!player || Object.keys(player.acquiredUpgrades).length === 0) {
        bar.classList.add('hidden');
        pauseHtml += 'Nenhuma melhoria ainda.';
    } else {
        bar.classList.remove('hidden');
        Object.keys(player.acquiredUpgrades).forEach(cardId => {
            const card = UPGRADE_CARDS_POOL.find(c => c.id === cardId);
            const count = player.acquiredUpgrades[cardId];
            if (card) {
                const badge = document.createElement('div');
                badge.className = 'upgrade-badge';
                badge.innerHTML = `${card.icon} x${count}`;
                bar.appendChild(badge);
                pauseHtml += `${card.icon} ${card.name} (Nvl ${count})<br>`;
            }
        });
    }

    if (pauseList) pauseList.innerHTML = pauseHtml;
}

function showBannerNotification(text) {
    const banner = document.getElementById('banner-notification');
    if (!banner) return;
    banner.innerText = text;
    banner.classList.remove('hidden');
    if (bannerTimeout) clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => {
        banner.classList.add('hidden');
        bannerTimeout = null;
    }, 2600);
}

function spawnEnemy() {
    if (gameRunning && !gamePaused && !cutsceneActive && !activeBoss && waveEnemiesSpawned < ENEMIES_PER_WAVE && enemies.length < 20) {
        waveEnemiesSpawned++;
        const isElite = (waveLevel >= 3 && Math.random() < 0.18);
        const isCreeper = (!isElite && waveLevel >= 2 && Math.random() < 0.22);
        const isFast = (!isElite && !isCreeper && Math.random() > 0.45);
        enemies.push(new Enemy(isFast, isElite, isCreeper));
        updateHUD();
    }
}

/* ----------------------------------------------------
   INTERFACE, LOBBY & LOJA
---------------------------------------------------- */
let shopSelectedHatItem = null;

function openClassSelect() {
    audio.init();
    document.getElementById('lobby-screen').classList.add('hidden');
    document.getElementById('class-select-screen').classList.remove('hidden');
}

function returnToLobbyFromClass() {
    document.getElementById('class-select-screen').classList.add('hidden');
    document.getElementById('lobby-screen').classList.remove('hidden');
    renderLobbyPreview();
}

function openShop() {
    audio.init();
    document.getElementById('lobby-screen').classList.add('hidden');
    document.getElementById('shop-screen').classList.remove('hidden');
    renderShopHats();
}

function closeShop() {
    document.getElementById('shop-screen').classList.add('hidden');
    document.getElementById('lobby-screen').classList.remove('hidden');
    renderLobbyPreview();
}

function renderShopHats() {
    const grid = document.getElementById('shop-items-grid');
    if (!grid) return;
    grid.innerHTML = '';

    SHOP_HATS.forEach(hat => {
        const isUnlocked = playerData.unlockedHats.includes(hat.id) || hat.price === 0;
        const isEquipped = (playerData.equippedHat === hat.id);

        const card = document.createElement('div');
        card.className = `shop-item-card rarity-${hat.rarity} ${isEquipped ? 'equipped' : ''}`;
        card.onclick = () => previewHatInShop(hat);

        let actionBtnHtml = '';
        if (isEquipped) {
            actionBtnHtml = `<button class="btn-shop-action btn-equipped">✓ Equipado</button>`;
        } else if (isUnlocked) {
            actionBtnHtml = `<button class="btn-shop-action btn-equip" onclick="event.stopPropagation(); equipHat('${hat.id}')">Equipar</button>`;
        } else {
            const canAfford = playerData.coins >= hat.price;
            actionBtnHtml = `<button class="btn-shop-action btn-buy" style="${canAfford ? '' : 'opacity:0.6;'}" onclick="event.stopPropagation(); buyHat('${hat.id}', ${hat.price})">🪙 ${hat.price}</button>`;
        }

        card.innerHTML = `
            <div class="item-icon-preview">${hat.icon}</div>
            <div class="shop-item-title">${hat.name}</div>
            <div class="shop-item-desc">${hat.desc}</div>
            <div class="hat-perk-badge">${hat.perkShort}</div>
            ${actionBtnHtml}
        `;

        grid.appendChild(card);
    });

    const current = SHOP_HATS.find(h => h.id === playerData.equippedHat) || SHOP_HATS[0];
    previewHatInShop(current);
}

function previewHatInShop(hat) {
    shopSelectedHatItem = hat;
    const infoEl = document.getElementById('shop-selected-info');
    if (infoEl) {
        infoEl.innerHTML = `
            <div style="font-weight:bold; color:#66fcf1; font-size:0.78rem;">${hat.name}</div>
            <div style="margin:2px 0; color:#f1c40f; font-size:0.65rem;">${hat.rarity.toUpperCase()} &bull; ${hat.price === 0 ? 'Grátis' : hat.price + ' Moedas'}</div>
            <div style="font-size:0.62rem; color:var(--text-light);">${hat.desc}</div>
            <div class="hat-perk-highlight">
                <strong>⚡ PODER ESPECIAL:</strong>
                ${hat.perkDesc}
            </div>
        `;
    }
    renderShopPreviewCanvas(hat);
}

function buyHat(hatId, price) {
    if (playerData.coins >= price) {
        playerData.coins -= price;
        if (!playerData.unlockedHats.includes(hatId)) {
            playerData.unlockedHats.push(hatId);
        }
        equipHat(hatId);
        audio.playCoin();
        triggerHaptic(20);
        savePlayerData();
        renderShopHats();
        showToast("Chapéu desbloqueado e equipado!");
    } else {
        showToast("🪙 Moedas insuficientes! Derrote monstros e chefões para ganhar mais.");
    }
}

function equipHat(hatId) {
    playerData.equippedHat = hatId;
    audio.playCoin();
    triggerHaptic(15);
    savePlayerData();
    renderShopHats();
    renderLobbyPreview();
}

let previewRotation = 0;

function selectRace(raceKey) {
    if (!RACES[raceKey]) return;
    audio.init();
    audio.playCoin();
    playerData.selectedRace = raceKey;
    savePlayerData();

    document.querySelectorAll('.race-card').forEach(c => c.classList.remove('active'));
    const activeCard = document.getElementById(`race-card-${raceKey}`);
    if (activeCard) activeCard.classList.add('active');

    renderLobbyPreview();
}

let lastPreviewStateKey = '';

function updateLobbyPreviewInfo(tempPlayer) {
    const stateKey = `${playerData.selectedClass}|${playerData.selectedRace}|${playerData.equippedHat}`;
    if (stateKey === lastPreviewStateKey) return;
    lastPreviewStateKey = stateKey;

    const raceBadge = document.getElementById('preview-race-badge');
    const badge = document.getElementById('preview-class-badge');
    const name = document.getElementById('preview-player-name');
    const hat = document.getElementById('preview-hat-name');
    const racialHint = document.getElementById('preview-racial-hint');

    if (raceBadge && tempPlayer.raceConfig) {
        raceBadge.innerText = `${tempPlayer.raceConfig.icon} ${tempPlayer.raceConfig.name}`;
    }
    if (badge) badge.innerText = `${tempPlayer.classIcon} ${tempPlayer.className}`;
    if (name) name.innerText = `Herói ${tempPlayer.raceName} ${tempPlayer.className}`;
    if (racialHint && tempPlayer.raceConfig) {
        racialHint.innerText = `⚡ ${tempPlayer.raceConfig.abilityName} (${(tempPlayer.raceConfig.cooldown / 1000).toFixed(1)}s)`;
    }
    const hatObj = SHOP_HATS.find(h => h.id === playerData.equippedHat);
    if (hat) hat.innerText = hatObj ? `${hatObj.icon} ${hatObj.name}` : '❌ Sem Chapéu';

    const activeRaceCard = document.getElementById(`race-card-${playerData.selectedRace}`);
    if (activeRaceCard && !activeRaceCard.classList.contains('active')) {
        document.querySelectorAll('.race-card').forEach(c => c.classList.remove('active'));
        activeRaceCard.classList.add('active');
    }
}

function renderLobbyPreview() {
    const pCanvas = document.getElementById('previewCanvas');
    if (!pCanvas) return;
    const pCtx = pCanvas.getContext('2d');
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

    const tempPlayer = new Player(playerData.selectedClass);
    tempPlayer.x = pCanvas.width / 2;
    tempPlayer.y = pCanvas.height / 2;
    tempPlayer.angle = previewRotation;
    tempPlayer.equippedHat = playerData.equippedHat;

    tempPlayer.draw(pCtx, true);
    updateLobbyPreviewInfo(tempPlayer);
}

function renderShopPreviewCanvas(previewHat) {
    const sCanvas = document.getElementById('shopPreviewCanvas');
    if (!sCanvas) return;
    const sCtx = sCanvas.getContext('2d');
    sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);

    const tempPlayer = new Player(playerData.selectedClass);
    tempPlayer.x = sCanvas.width / 2;
    tempPlayer.y = sCanvas.height / 2;
    tempPlayer.angle = previewRotation;

    if (previewHat) {
        tempPlayer.equippedHat = previewHat.id;
    }

    tempPlayer.draw(sCtx, true);
}

setInterval(() => {
    previewRotation += 0.03;
    const lobby = document.getElementById('lobby-screen');
    if (lobby && !lobby.classList.contains('hidden')) {
        renderLobbyPreview();
    }
    const shop = document.getElementById('shop-screen');
    if (shop && !shop.classList.contains('hidden')) {
        renderShopPreviewCanvas(shopSelectedHatItem);
    }
}, 33);

function showStatsModal() {
    document.getElementById('stat-high-score').innerText = playerData.highScore;
    document.getElementById('stat-total-kills').innerText = playerData.totalKills;
    document.getElementById('stat-total-coins').innerText = playerData.coins;
    document.getElementById('stat-unlocked-items').innerText = `${playerData.unlockedHats.length}/${SHOP_HATS.length}`;
    document.getElementById('stats-modal').classList.remove('hidden');
}

function hideStatsModal() { document.getElementById('stats-modal').classList.add('hidden'); }
function showControlsModal() { document.getElementById('controls-modal').classList.remove('hidden'); }
function hideControlsModal() { document.getElementById('controls-modal').classList.add('hidden'); }

function updateAudioButtons() {
    const btn = document.getElementById('audio-toggle-btn');
    if (btn) btn.innerText = audio.enabled ? "🔊 Som: ON" : "🔇 Som: OFF";
    const pauseBtn = document.getElementById('pause-audio-btn');
    if (pauseBtn) pauseBtn.innerText = audio.enabled ? "🔊 Som: ON" : "🔇 Som: OFF";
    const hudBtn = document.getElementById('hud-audio-btn');
    if (hudBtn) hudBtn.innerText = audio.enabled ? "🔊" : "🔇";
}

function toggleAudio() {
    audio.init();
    audio.enabled = !audio.enabled;
    updateAudioButtons();
}

function updateCutscenesButtons() {
    const label = playerData.cutscenesEnabled ? "🎬 Cutscenes: ON" : "🎬 Cutscenes: OFF";
    const btn = document.getElementById('cutscenes-toggle-btn');
    if (btn) btn.innerText = label;
    const pauseBtn = document.getElementById('pause-cutscenes-btn');
    if (pauseBtn) pauseBtn.innerText = label;
}

function toggleCutscenes() {
    playerData.cutscenesEnabled = !playerData.cutscenesEnabled;
    if (!playerData.cutscenesEnabled) endAttackCutscene();
    savePlayerData();
    updateCutscenesButtons();
}

function resetInputState() {
    joystickActive = false;
    joystickTouchId = null;
    joystickVector = { x: 0, y: 0 };
    isMobileAttacking = false;
    isMouseDown = false;
    keys = {};

    if (typeof document !== 'undefined') {
        const joystickStick = document.getElementById('joystick-stick');
        const joystickBase = document.getElementById('joystick-base');
        if (joystickStick) joystickStick.style.transform = 'translate3d(0px, 0px, 0px)';
        if (joystickBase) {
            joystickBase.style.left = '';
            joystickBase.style.bottom = '';
            joystickBase.classList.remove('active');
        }
        document.querySelectorAll('.mobile-btn.pressed').forEach(b => b.classList.remove('pressed'));
    }
}

function togglePauseGame() {
    if (!gameRunning || isUpgradingWave) return;
    gamePaused = !gamePaused;
    const pauseModal = document.getElementById('pause-modal');
    if (gamePaused) {
        pauseGameClock();
        resetInputState();
        renderActiveUpgradesHUD();
        if (pauseModal) pauseModal.classList.remove('hidden');
    } else {
        if (pauseModal) pauseModal.classList.add('hidden');
        resumeGameClock();
        lastFrameTime = performance.now();
    }
}

function startGameWithClass(classKey) {
    audio.init();
    resizeGame();
    resetGameClock();
    resetInputState();
    endAttackCutscene();
    if (bossDieUpgradeTimer) { clearTimeout(bossDieUpgradeTimer); bossDieUpgradeTimer = null; }
    if (cardUnpauseTimeout) { clearTimeout(cardUnpauseTimeout); cardUnpauseTimeout = null; }

    playerData.selectedClass = CLASSES[classKey] ? classKey : 'guerreiro';
    savePlayerData();

    document.getElementById('class-select-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('controls-hint').classList.remove('hidden');
    document.getElementById('mobile-controls').classList.remove('hidden');

    player = new Player(playerData.selectedClass);
    const avatar = document.getElementById('hud-avatar-icon');
    if (avatar) avatar.innerText = player.classIcon;

    score = 0;
    waveLevel = 1;
    waveEnemiesSpawned = 0;
    waveEnemiesKilled = 0;
    runCoinsEarned = 0;
    elapsedSeconds = 0;
    lastAttackTime = 0;
    lastHudSyncTime = 0;
    const diffEl = document.getElementById('difficulty-text');
    if (diffEl) diffEl.innerText = waveLevel;
    
    activeBoss = null;
    bossProjectiles = [];
    bossTelegraphs = [];
    bossShockwaveRings = [];
    shadowMinions = [];
    arcanePrisonFields = [];
    hellRifts = [];
    divineBeams = [];
    screenShake = 0;
    enemyHpMultiplier = 1.0;
    enemySpeedMultiplier = 1.0;
    enemies = [];
    projectiles = [];
    dropPickups = [];
    damageTexts = [];
    slashVisuals = [];
    clawVisuals = [];
    particleEffects = [];
    shockwaveEffects = [];
    dashGhosts = [];

    const bossBar = document.getElementById('boss-hud-bar');
    if (bossBar) {
        bossBar.classList.add('hidden');
        bossBar.classList.remove('enraged');
    }

    renderActiveUpgradesHUD();
    updateHUD();

    gameRunning = true;
    gamePaused = false;
    isUpgradingWave = false;
    lastFrameTime = performance.now();

    if (spawnInterval) clearInterval(spawnInterval);
    spawnInterval = setInterval(spawnEnemy, 850);

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (gameRunning && !gamePaused) {
            elapsedSeconds++;
            const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
            const secs = String(elapsedSeconds % 60).padStart(2, '0');
            const timeEl = document.getElementById('final-time');
            if (timeEl) timeEl.innerText = `${mins}:${secs}`;
        }
    }, 1000);

    requestAnimationFrame(gameLoop);
}

function triggerGameOver() {
    gameRunning = false;
    gamePaused = false;
    isUpgradingWave = false;
    resetGameClock();
    resetInputState();
    endAttackCutscene();
    clearInterval(spawnInterval);
    clearInterval(timerInterval);
    if (bossDieUpgradeTimer) { clearTimeout(bossDieUpgradeTimer); bossDieUpgradeTimer = null; }
    if (cardUnpauseTimeout) { clearTimeout(cardUnpauseTimeout); cardUnpauseTimeout = null; }

    audio.playGameOver();
    triggerHaptic([50, 50, 150]);

    if (score > playerData.highScore) {
        playerData.highScore = score;
    }
    savePlayerData();

    const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
    const secs = String(elapsedSeconds % 60).padStart(2, '0');

    document.getElementById('final-score').innerText = score;
    document.getElementById('final-coins').innerText = `+${runCoinsEarned} 🪙`;
    document.getElementById('final-time').innerText = `${mins}:${secs}`;
    document.getElementById('final-wave').innerText = waveLevel;

    document.getElementById('hud').classList.add('hidden');
    document.getElementById('mobile-controls').classList.add('hidden');
    document.getElementById('controls-hint').classList.add('hidden');
    const upgradesBar = document.getElementById('active-upgrades-bar');
    if (upgradesBar) upgradesBar.classList.add('hidden');
    const bossBar = document.getElementById('boss-hud-bar');
    if (bossBar) bossBar.classList.add('hidden');
    const warning = document.getElementById('boss-warning-banner');
    if (warning) warning.classList.add('hidden');

    document.getElementById('game-over-screen').classList.remove('hidden');
}

function restartGame() {
    document.getElementById('game-over-screen').classList.add('hidden');
    startGameWithClass(playerData.selectedClass);
}

function goToLobbyFromGame() {
    gameRunning = false;
    gamePaused = false;
    isUpgradingWave = false;
    resetGameClock();
    resetInputState();
    endAttackCutscene();
    clearInterval(spawnInterval);
    clearInterval(timerInterval);
    if (bossDieUpgradeTimer) { clearTimeout(bossDieUpgradeTimer); bossDieUpgradeTimer = null; }
    if (cardUnpauseTimeout) { clearTimeout(cardUnpauseTimeout); cardUnpauseTimeout = null; }

    document.getElementById('upgrade-cards-modal').classList.add('hidden');
    document.getElementById('pause-modal').classList.add('hidden');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('mobile-controls').classList.add('hidden');
    document.getElementById('controls-hint').classList.add('hidden');
    const upgradesBar = document.getElementById('active-upgrades-bar');
    if (upgradesBar) upgradesBar.classList.add('hidden');
    const banner = document.getElementById('banner-notification');
    if (banner) banner.classList.add('hidden');
    const bossBar = document.getElementById('boss-hud-bar');
    if (bossBar) bossBar.classList.add('hidden');
    const warning = document.getElementById('boss-warning-banner');
    if (warning) warning.classList.add('hidden');

    document.getElementById('lobby-screen').classList.remove('hidden');
    renderLobbyPreview();
}

/* ----------------------------------------------------
   ATUALIZAÇÃO DO HUD MOBILE
---------------------------------------------------- */
function updateHUD() {
    if (player) {
        // Barra de HP
        const hpBar = document.getElementById('hp-bar');
        const hpText = document.getElementById('hp-text');
        if (hpBar && hpText) {
            if (player.isMechaMode) {
                hpBar.style.width = `${Math.max(0, (player.mechaHp / player.mechaMaxHp) * 100)}%`;
                hpText.innerText = `${Math.max(0, Math.round(player.mechaHp))}`;
            } else {
                hpBar.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
                hpText.innerText = `${Math.max(0, Math.round(player.hp))}`;
            }
        }

        // Barra de Mana
        const manaBar = document.getElementById('mana-bar');
        const manaText = document.getElementById('mana-text');
        if (manaBar && manaText) {
            manaBar.style.width = `${Math.max(0, (player.mana / player.maxMana) * 100)}%`;
            manaText.innerText = `${Math.max(0, Math.round(player.mana))}`;
        }

        // Barra Especial Mobile
        const spBar = document.getElementById('special-bar-fill');
        const spLabel = document.getElementById('special-bar-label');
        const spText = document.getElementById('special-bar-text');
        const specialBtn = document.getElementById('btn-special');
        const specialBtnLabel = document.getElementById('mobile-special-label');

        if (spBar && spLabel && spText && specialBtn && specialBtnLabel) {
            if (player.type === 'vampiro') {
                spLabel.innerText = "BAT";
                spLabel.style.color = "#ff1744";
                spBar.style.background = "linear-gradient(90deg, #b71c1c, #ff1744)";
                if (player.isVampireFrenzy) {
                    spBar.style.width = `${(player.vampireFrenzyTimer / 5) * 100}%`;
                    spText.innerText = `${Math.ceil(player.vampireFrenzyTimer)}s`;
                    specialBtnLabel.innerText = `${Math.ceil(player.vampireFrenzyTimer)}s`;
                    specialBtn.classList.remove('charged');
                } else {
                    spBar.style.width = `${player.vampireCharge}%`;
                    spText.innerText = `${Math.round(player.vampireCharge)}%`;
                    specialBtnLabel.innerText = `${Math.round(player.vampireCharge)}%`;
                    specialBtn.classList.toggle('charged', player.vampireCharge >= 100);
                }
            } else if (player.type === 'guerreiro') {
                spLabel.innerText = "FÚR";
                spLabel.style.color = "#e67e22";
                spBar.style.background = "linear-gradient(90deg, #d35400, #f39c12)";
                if (player.isFireMode) {
                    spBar.style.width = `${(player.fireModeTimer / 10) * 100}%`;
                    spText.innerText = `${Math.ceil(player.fireModeTimer)}s`;
                    specialBtnLabel.innerText = `${Math.ceil(player.fireModeTimer)}s`;
                    specialBtn.classList.remove('charged');
                } else {
                    spBar.style.width = `${player.fury}%`;
                    spText.innerText = `${Math.round(player.fury)}%`;
                    specialBtnLabel.innerText = `${Math.round(player.fury)}%`;
                    specialBtn.classList.toggle('charged', player.fury >= 100);
                }
            } else if (player.type === 'atirador') {
                spLabel.innerText = "BOT";
                spLabel.style.color = "#f1c40f";
                spBar.style.background = "linear-gradient(90deg, #f39c12, #f1c40f)";
                if (player.isMechaMode) {
                    spBar.style.width = `${(player.mechaHp / player.mechaMaxHp) * 100}%`;
                    spText.innerText = "ATIVO";
                    specialBtnLabel.innerText = "ROBÔ";
                    specialBtn.classList.remove('charged');
                } else {
                    spBar.style.width = `${player.mechaCharge}%`;
                    spText.innerText = `${Math.round(player.mechaCharge)}%`;
                    specialBtnLabel.innerText = `${Math.round(player.mechaCharge)}%`;
                    specialBtn.classList.toggle('charged', player.mechaCharge >= 100);
                }
            } else if (player.type === 'mago') {
                spLabel.innerText = "ARC";
                spLabel.style.color = "#9b59b6";
                spBar.style.background = "linear-gradient(90deg, #8e44ad, #bb86fc)";
                spBar.style.width = `${player.mageCharge}%`;
                spText.innerText = `${Math.round(player.mageCharge)}%`;
                specialBtnLabel.innerText = `${Math.round(player.mageCharge)}%`;
                specialBtn.classList.toggle('charged', player.mageCharge >= 100);
            } else if (player.type === 'assassino') {
                spLabel.innerText = "COR";
                spLabel.style.color = "#e74c3c";
                spBar.style.background = "linear-gradient(90deg, #c0392b, #e74c3c)";
                if (player.isThousandSlashes) {
                    spBar.style.width = `${(player.thousandSlashesTimer / 10) * 100}%`;
                    spText.innerText = `${Math.ceil(player.thousandSlashesTimer)}s`;
                    specialBtnLabel.innerText = `${Math.ceil(player.thousandSlashesTimer)}s`;
                    specialBtn.classList.remove('charged');
                } else {
                    spBar.style.width = `${player.assassinCharge}%`;
                    spText.innerText = `${Math.round(player.assassinCharge)}%`;
                    specialBtnLabel.innerText = `${Math.round(player.assassinCharge)}%`;
                    specialBtn.classList.toggle('charged', player.assassinCharge >= 100);
                }
            } else if (player.type === 'paladino') {
                spLabel.innerText = "ÉGI";
                spLabel.style.color = "#f1c40f";
                spBar.style.background = "linear-gradient(90deg, #d4ac0d, #f1c40f)";
                if (player.isPaladinAegis) {
                    spBar.style.width = `${(player.paladinAegisTimer / 8) * 100}%`;
                    spText.innerText = `${Math.ceil(player.paladinAegisTimer)}s`;
                    specialBtnLabel.innerText = `${Math.ceil(player.paladinAegisTimer)}s`;
                    specialBtn.classList.remove('charged');
                } else {
                    spBar.style.width = `${player.paladinCharge}%`;
                    spText.innerText = `${Math.round(player.paladinCharge)}%`;
                    specialBtnLabel.innerText = `${Math.round(player.paladinCharge)}%`;
                    specialBtn.classList.toggle('charged', player.paladinCharge >= 100);
                }
            } else if (player.type === 'necromante') {
                spLabel.innerText = "ALM";
                spLabel.style.color = "#00e676";
                spBar.style.background = "linear-gradient(90deg, #00a152, #00e676)";
                spBar.style.width = `${player.necroCharge}%`;
                spText.innerText = `${Math.round(player.necroCharge)}%`;
                specialBtnLabel.innerText = `${Math.round(player.necroCharge)}%`;
                specialBtn.classList.toggle('charged', player.necroCharge >= 100);
            } else if (player.type === 'samurai') {
                spLabel.innerText = "DRG";
                spLabel.style.color = "#00cec9";
                spBar.style.background = "linear-gradient(90deg, #0097a7, #00cec9)";
                if (player.isDragonStorm) {
                    spBar.style.width = `${(player.dragonStormTimer / 6) * 100}%`;
                    spText.innerText = `${Math.ceil(player.dragonStormTimer)}s`;
                    specialBtnLabel.innerText = `${Math.ceil(player.dragonStormTimer)}s`;
                    specialBtn.classList.remove('charged');
                } else {
                    spBar.style.width = `${player.samuraiCharge}%`;
                    spText.innerText = `${Math.round(player.samuraiCharge)}%`;
                    specialBtnLabel.innerText = `${Math.round(player.samuraiCharge)}%`;
                    specialBtn.classList.toggle('charged', player.samuraiCharge >= 100);
                }
            }
        }

        // Botão & Barra de Habilidade Racial
        const btnRacial = document.getElementById('btn-racial');
        const racialIcon = document.getElementById('mobile-racial-icon');
        const racialLabel = document.getElementById('mobile-racial-label');
        const racialCdOverlay = document.getElementById('mobile-racial-cd');
        const rcBar = document.getElementById('racial-bar-fill');
        const rcText = document.getElementById('racial-bar-text');

        if (btnRacial && racialIcon && racialLabel && racialCdOverlay && player.raceConfig) {
            racialIcon.innerText = player.raceConfig.abilityIcon;
            const now = getGameTime();
            const cd = player.currentRacialCooldown || player.racialCooldown;
            const remainingMs = Math.max(0, cd - (now - player.lastRacialUseTime));

            if (player.isParrying) {
                btnRacial.classList.remove('cooling');
                btnRacial.classList.add('ready');
                racialLabel.innerText = "DEFESA!";
                racialCdOverlay.innerText = "";
                if (rcBar && rcText) {
                    rcBar.style.width = "100%";
                    rcBar.style.background = "linear-gradient(90deg, #f1c40f, #ffffff)";
                    rcText.innerText = "DEFESA!";
                }
            } else if (remainingMs > 0) {
                btnRacial.classList.add('cooling');
                btnRacial.classList.remove('ready');
                const remSec = (remainingMs / 1000).toFixed(1);
                racialLabel.innerText = `${remSec}s`;
                racialCdOverlay.innerText = `${remSec}s`;
                if (rcBar && rcText) {
                    const pct = Math.max(0, 100 - (remainingMs / cd) * 100);
                    rcBar.style.width = `${pct}%`;
                    rcBar.style.background = "linear-gradient(90deg, #7f8c8d, #3498db)";
                    rcText.innerText = `${remSec}s`;
                }
            } else {
                btnRacial.classList.remove('cooling');
                btnRacial.classList.add('ready');
                racialLabel.innerText = "PRONTO";
                racialCdOverlay.innerText = "";
                if (rcBar && rcText) {
                    rcBar.style.width = "100%";
                    rcBar.style.background = "linear-gradient(90deg, #2980b9, #66fcf1)";
                    rcText.innerText = "PRONTO";
                }
            }
        }

        // Onda e Progresso
        checkWaveProgress();
    }

    const scoreEl = document.getElementById('score-text');
    if (scoreEl) scoreEl.innerText = score;
    updateCurrencyDisplays();
}

/* ----------------------------------------------------
   CONTROLES TOUCH / JOYSTICK MULTI-TOQUE ERGONÔMICOS
---------------------------------------------------- */
function initTouchControls() {
    const joystickZone = document.getElementById('joystick-zone');
    const joystickBase = document.getElementById('joystick-base');
    const joystickStick = document.getElementById('joystick-stick');
    const btnAttack = document.getElementById('btn-attack');
    const btnDash = document.getElementById('btn-dash');
    const btnSpecial = document.getElementById('btn-special');
    const btnRacial = document.getElementById('btn-racial');

    if (!joystickZone || !joystickBase || !joystickStick) return;

    let attackTouchId = null;
    let dashTouchId = null;
    let specialTouchId = null;
    let racialTouchId = null;

    joystickZone.addEventListener('touchstart', (e) => {
        e.preventDefault();
        audio.init();
        if (joystickActive) return;

        const touch = e.changedTouches[0];
        if (!touch) return;
        joystickTouchId = touch.identifier;
        joystickActive = true;

        const zoneRect = joystickZone.getBoundingClientRect();
        const baseW = joystickBase.offsetWidth || 112;
        const baseH = joystickBase.offsetHeight || 112;
        const halfW = baseW / 2;
        const halfH = baseH / 2;

        const relX = touch.clientX - zoneRect.left;
        const relY = touch.clientY - zoneRect.top;
        const clampedX = Math.max(halfW, Math.min(zoneRect.width - halfW, relX));
        const clampedY = Math.max(halfH, Math.min(zoneRect.height - halfH, relY));

        joystickBase.style.left = `${clampedX - halfW}px`;
        joystickBase.style.bottom = `${zoneRect.height - clampedY - halfH}px`;
        joystickBase.classList.add('active');

        joystickCenter = {
            x: zoneRect.left + clampedX,
            y: zoneRect.top + clampedY
        };

        updateJoystickPosition(touch.clientX, touch.clientY);
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
        if (!joystickActive) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
            const touch = e.changedTouches[i];
            if (touch.identifier === joystickTouchId) {
                e.preventDefault();
                updateJoystickPosition(touch.clientX, touch.clientY);
                break;
            }
        }
    }, { passive: false });

    const endJoystick = (e) => {
        if (!joystickActive) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i].identifier === joystickTouchId) {
                joystickActive = false;
                joystickTouchId = null;
                joystickVector = { x: 0, y: 0 };
                joystickStick.style.transform = `translate3d(0px, 0px, 0px)`;
                joystickBase.style.left = '';
                joystickBase.style.bottom = '';
                joystickBase.classList.remove('active');
                break;
            }
        }
    };

    window.addEventListener('touchend', endJoystick);
    window.addEventListener('touchcancel', endJoystick);

    function updateJoystickPosition(touchX, touchY) {
        const dx = touchX - joystickCenter.x;
        const dy = touchY - joystickCenter.y;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        const clampedDist = Math.min(dist, JOYSTICK_MAX_RADIUS);
        const stickX = Math.cos(angle) * clampedDist;
        const stickY = Math.sin(angle) * clampedDist;

        joystickStick.style.transform = `translate3d(${stickX}px, ${stickY}px, 0px)`;
        joystickVector = {
            x: stickX / JOYSTICK_MAX_RADIUS,
            y: stickY / JOYSTICK_MAX_RADIUS
        };
    }

    // BOTÃO DE ATAQUE COM AUTO-DISPARO CONTÍNUO AO SEGURAR
    if (btnAttack) {
        btnAttack.addEventListener('touchstart', (e) => {
            e.preventDefault();
            audio.init();
            const touch = e.changedTouches[0];
            if (touch && attackTouchId === null) attackTouchId = touch.identifier;
            isMobileAttacking = true;
            btnAttack.classList.add('pressed');
            triggerHaptic(15);
            if (player && gameRunning && !gamePaused) player.useAbility();
        }, { passive: false });

        const endAttack = (e) => {
            e.preventDefault();
            for (let i = 0; i < e.changedTouches.length; i++) {
                if (attackTouchId === null || e.changedTouches[i].identifier === attackTouchId) {
                    attackTouchId = null;
                    isMobileAttacking = false;
                    btnAttack.classList.remove('pressed');
                    break;
                }
            }
        };
        btnAttack.addEventListener('touchend', endAttack, { passive: false });
        btnAttack.addEventListener('touchcancel', endAttack, { passive: false });
    }

    // DASH
    if (btnDash) {
        btnDash.addEventListener('touchstart', (e) => {
            e.preventDefault();
            audio.init();
            const touch = e.changedTouches[0];
            if (touch) dashTouchId = touch.identifier;
            btnDash.classList.add('pressed');
            if (player && gameRunning && !gamePaused) player.dash();
        }, { passive: false });

        const endDash = (e) => {
            e.preventDefault();
            for (let i = 0; i < e.changedTouches.length; i++) {
                if (dashTouchId === null || e.changedTouches[i].identifier === dashTouchId) {
                    dashTouchId = null;
                    btnDash.classList.remove('pressed');
                    break;
                }
            }
        };
        btnDash.addEventListener('touchend', endDash, { passive: false });
        btnDash.addEventListener('touchcancel', endDash, { passive: false });
    }

    // ESPECIAL
    if (btnSpecial) {
        btnSpecial.addEventListener('touchstart', (e) => {
            e.preventDefault();
            audio.init();
            const touch = e.changedTouches[0];
            if (touch) specialTouchId = touch.identifier;
            btnSpecial.classList.add('pressed');
            if (player && gameRunning && !gamePaused) player.triggerSpecialAbility();
        }, { passive: false });

        const endSpecial = (e) => {
            e.preventDefault();
            for (let i = 0; i < e.changedTouches.length; i++) {
                if (specialTouchId === null || e.changedTouches[i].identifier === specialTouchId) {
                    specialTouchId = null;
                    btnSpecial.classList.remove('pressed');
                    break;
                }
            }
        };
        btnSpecial.addEventListener('touchend', endSpecial, { passive: false });
        btnSpecial.addEventListener('touchcancel', endSpecial, { passive: false });
    }

    // BOTÃO DE HABILIDADE RACIAL TOUCH
    if (btnRacial) {
        btnRacial.addEventListener('touchstart', (e) => {
            e.preventDefault();
            audio.init();
            const touch = e.changedTouches[0];
            if (touch) racialTouchId = touch.identifier;
            btnRacial.classList.add('pressed');
            triggerHaptic(20);
            if (player && gameRunning && !gamePaused) player.useRacialAbility();
        }, { passive: false });

        const endRacial = (e) => {
            e.preventDefault();
            for (let i = 0; i < e.changedTouches.length; i++) {
                if (racialTouchId === null || e.changedTouches[i].identifier === racialTouchId) {
                    racialTouchId = null;
                    btnRacial.classList.remove('pressed');
                    break;
                }
            }
        };
        btnRacial.addEventListener('touchend', endRacial, { passive: false });
        btnRacial.addEventListener('touchcancel', endRacial, { passive: false });
    }
}

// TOQUE DIRETO NO CANVÁS (MIRA OU DISPARO DIRETO)
canvas.addEventListener('touchstart', (e) => {
    audio.init();
    if (e.target !== canvas) return;
    if (gameRunning && !gamePaused && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        mousePos.x = touch.clientX;
        mousePos.y = touch.clientY;
        if (player && !isMobileAttacking) {
            player.angle = Math.atan2(touch.clientY - player.y, touch.clientX - player.x);
            player.useAbility();
        }
    }
}, { passive: true });

// CONTROLES DE BACKUP (MOUSE E TECLADO PARA COMPUTADOR)
canvas.addEventListener('mousemove', (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
});

canvas.addEventListener('mousedown', (e) => {
    audio.init();
    if (e.button === 0 && gameRunning && !gamePaused) {
        isMouseDown = true;
        if (player) player.useAbility();
    } else if (e.button === 2 && gameRunning && !gamePaused) {
        if (player) player.dash();
    }
});

canvas.addEventListener('mouseup', () => { isMouseDown = false; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    audio.init();
    if (e.code === 'Space' && gameRunning && !gamePaused) {
        if (player) player.useAbility();
    }
    if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && gameRunning && !gamePaused) {
        if (player) player.dash();
    }
    if ((e.key === 'e' || e.key === 'E') && gameRunning && !gamePaused) {
        if (player) player.triggerSpecialAbility();
    }
    if ((e.key === 'q' || e.key === 'Q' || e.key === 'r' || e.key === 'R') && gameRunning && !gamePaused) {
        if (player) player.useRacialAbility();
    }
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        togglePauseGame();
    }
});

window.addEventListener('keyup', (e) => { keys[e.key] = false; });

// PAUSA AUTOMÁTICA AO MINIMIZAR / MUDAR DE ABA / PERDER FOCO
document.addEventListener('visibilitychange', () => {
    if (document.hidden && gameRunning && !gamePaused && !isUpgradingWave) {
        togglePauseGame();
    } else if (document.hidden) {
        resetInputState();
    }
});
window.addEventListener('blur', () => {
    resetInputState();
});

/* ----------------------------------------------------
   LOOP PRINCIPAL DO JOGO COM DELTA TIME
---------------------------------------------------- */
function gameLoop(currentTime) {
    if (!gameRunning) return;

    const deltaMs = currentTime - lastFrameTime;
    lastFrameTime = currentTime;
    
    // Normalização para 60 FPS (16.67ms por frame)
    let dt = deltaMs / 16.667;
    if (dt > 3.0) dt = 1.0;
    if (dt < 0.1) dt = 0.1;

    if (!gamePaused) {
        if (cutsceneActive) {
            cutsceneTimerMs -= deltaMs;
            if (cutsceneTimerMs <= 0) {
                endAttackCutscene();
            }
        }

        // Disparo contínuo com mira automática ao segurar
        if (!cutsceneActive && (isMouseDown || isMobileAttacking) && player) {
            player.useAbility();
        }

        ctx.save();

        // Zoom cinematográfico focado no herói durante cutscene de ataque
        if (cutsceneActive && player && cutsceneData) {
            const p = Math.max(0, Math.min(1, cutsceneTimerMs / Math.max(1, cutsceneTotalMs)));
            const zoomAmt = 1 + (cutsceneData.zoom - 1) * Math.sin(p * Math.PI);
            ctx.translate(player.x, player.y);
            ctx.scale(zoomAmt, zoomAmt);
            ctx.translate(-player.x, -player.y);
        }

        if (screenShake > 0) {
            ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
            screenShake *= Math.pow(0.88, dt);
            if (screenShake < 0.3) screenShake = 0;
        }

        // Fundo da Arena
        ctx.fillStyle = '#0b0f16';
        ctx.fillRect(-40, -40, canvasWidth + 80, canvasHeight + 80);

        // Grade sutil da arena
        ctx.strokeStyle = activeBoss ? 'rgba(255, 23, 68, 0.05)' : 'rgba(102, 252, 241, 0.035)';
        ctx.lineWidth = 1;
        for (let x = 0; x < canvasWidth; x += 48) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvasHeight); ctx.stroke();
        }
        for (let y = 0; y < canvasHeight; y += 48) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvasWidth, y); ctx.stroke();
        }

        // Alerta de Vida Crítica ou Frenesi
        if (player && (player.hp < player.maxHp * 0.3 || player.isVampireFrenzy)) {
            ctx.fillStyle = player.isVampireFrenzy ? 'rgba(255, 23, 68, 0.12)' : 'rgba(231, 76, 60, 0.1)';
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        }

        // Telegrafos e Zonas de Perigo do Chefe (Atrás de tudo)
        for (let i = bossTelegraphs.length - 1; i >= 0; i--) {
            if (!cutsceneActive && !bossTelegraphs[i].update(dt)) {
                bossTelegraphs.splice(i, 1);
            } else {
                bossTelegraphs[i].draw();
            }
        }

        // Selos da Prisão Arcana (Elfo)
        for (let i = arcanePrisonFields.length - 1; i >= 0; i--) {
            if (!cutsceneActive && !arcanePrisonFields[i].update(dt)) {
                arcanePrisonFields.splice(i, 1);
            } else {
                arcanePrisonFields[i].draw();
            }
        }

        // Fendas Infernais (Demônio)
        for (let i = hellRifts.length - 1; i >= 0; i--) {
            if (!cutsceneActive && !hellRifts[i].update(dt)) {
                hellRifts.splice(i, 1);
            } else {
                hellRifts[i].draw();
            }
        }

        // Pilares Celestiais (Celestial)
        for (let i = divineBeams.length - 1; i >= 0; i--) {
            if (!divineBeams[i].update(dt)) {
                divineBeams.splice(i, 1);
            } else {
                divineBeams[i].draw();
            }
        }

        // Rastros do Dash / Frenesi
        for (let i = dashGhosts.length - 1; i >= 0; i--) {
            dashGhosts[i].update(dt);
            dashGhosts[i].draw();
            if (dashGhosts[i].life <= 0) dashGhosts.splice(i, 1);
        }

        // Ondas de Choque
        for (let i = shockwaveEffects.length - 1; i >= 0; i--) {
            shockwaveEffects[i].update(dt);
            shockwaveEffects[i].draw();
            if (shockwaveEffects[i].life <= 0) shockwaveEffects.splice(i, 1);
        }

        // Ondas de Choque de Chefão
        for (let i = bossShockwaveRings.length - 1; i >= 0; i--) {
            if (!cutsceneActive && !bossShockwaveRings[i].update(dt)) {
                bossShockwaveRings.splice(i, 1);
            } else {
                bossShockwaveRings[i].draw();
            }
        }

        // Coletáveis (Moedas e Poções)
        for (let i = dropPickups.length - 1; i >= 0; i--) {
            if (!cutsceneActive && !dropPickups[i].update(dt)) {
                dropPickups.splice(i, 1);
            } else {
                dropPickups[i].draw();
            }
        }

        // Projéteis do Jogador
        for (let i = projectiles.length - 1; i >= 0; i--) {
            if (!cutsceneActive) projectiles[i].update(dt);
            projectiles[i].draw();
            if (projectiles[i].markedForDeletion) projectiles.splice(i, 1);
        }

        // Projéteis do Chefão
        for (let i = bossProjectiles.length - 1; i >= 0; i--) {
            if (!cutsceneActive && !bossProjectiles[i].update(dt)) {
                bossProjectiles.splice(i, 1);
            } else {
                bossProjectiles[i].draw();
            }
        }

        // Partículas
        for (let i = particleEffects.length - 1; i >= 0; i--) {
            particleEffects[i].update(dt);
            particleEffects[i].draw();
            if (particleEffects[i].life <= 0) particleEffects.splice(i, 1);
        }

        // Jogador
        if (!cutsceneActive) player.move(dt);
        player.draw();

        // Sombras do Mago / Esqueletos do Necromante
        for (let i = shadowMinions.length - 1; i >= 0; i--) {
            const sm = shadowMinions[i];
            if (!sm) continue;
            if (!cutsceneActive) sm.update(dt);
            if (sm.hp > 0 && shadowMinions.includes(sm)) sm.draw();
        }

        // Inimigos Normais (iteração reversa segura contra splice em explosões/creepers)
        for (let i = enemies.length - 1; i >= 0; i--) {
            const enemy = enemies[i];
            if (!enemy) continue;
            if (!cutsceneActive) enemy.update(dt);
            if (!enemy.isDead && enemies.includes(enemy)) enemy.draw();
        }

        // Chefão Épico
        if (activeBoss) {
            if (!cutsceneActive) activeBoss.update(dt);
            activeBoss.draw();
        }

        // Efeitos de Garras e Cortes
        for (let i = clawVisuals.length - 1; i >= 0; i--) {
            clawVisuals[i].update(dt);
            clawVisuals[i].draw();
            if (clawVisuals[i].life <= 0) clawVisuals.splice(i, 1);
        }

        for (let i = slashVisuals.length - 1; i >= 0; i--) {
            slashVisuals[i].update(dt);
            slashVisuals[i].draw();
            if (slashVisuals[i].life <= 0) slashVisuals.splice(i, 1);
        }

        // Números de Dano
        for (let i = damageTexts.length - 1; i >= 0; i--) {
            damageTexts[i].update(dt);
            damageTexts[i].draw();
            if (damageTexts[i].life <= 0) damageTexts.splice(i, 1);
        }

        // Aura radial no canvas durante cutscene de ataque
        if (cutsceneActive && player && cutsceneData) {
            const p = Math.max(0, Math.min(1, cutsceneTimerMs / Math.max(1, cutsceneTotalMs)));
            ctx.save();
            ctx.strokeStyle = cutsceneData.color;
            ctx.globalAlpha = 0.55 * p;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(player.x, player.y, 44 + (1 - p) * 90, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        ctx.restore();

        // Sincroniza barras de Mana, Cooldown Racial e Especiais em tempo real (~12x/s)
        if (currentTime - lastHudSyncTime >= 80) {
            lastHudSyncTime = currentTime;
            updateHUD();
        }
    }

    requestAnimationFrame(gameLoop);
}

/* ----------------------------------------------------
   INICIALIZAÇÃO DO APP
---------------------------------------------------- */
window.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    resizeGame();
    initTouchControls();
    updateFullscreenButtonsVisibility();
    updateAudioButtons();
    updateCutscenesButtons();
    renderLobbyPreview();
    
    // Desbloqueia o áudio no primeiro toque em qualquer lugar
    window.addEventListener('touchstart', () => audio.init(), { once: true });
    window.addEventListener('click', () => audio.init(), { once: true });
});
