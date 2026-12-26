
// ==========================================
// MODULE: AUDIO SYSTEM
// ID: SYS-AUDIO
// VERSION: 1.1.0
// ==========================================

const AudioSystem = (() => {

    const introAudio = new Audio("sound/introambient.mp3");
    introAudio.volume = 0.25;
    introAudio.loop = false;

    let audioContext = null;

    function initializeKeyboard() {
        if (!audioContext) {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }
    }

    function playKey() {
        if (!audioContext) return;

        const now = audioContext.currentTime;

        // Noise generator
        const duration = 0.025 + Math.random() * 0.018;
        const sampleRate = audioContext.sampleRate;
        const buffer = audioContext.createBuffer(
            1,
            Math.ceil(sampleRate * duration),
            sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < data.length; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = audioContext.createBufferSource();
        noise.buffer = buffer;

        const filter = audioContext.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1800 + Math.random() * 1200;

        const volume = audioContext.createGain();
        const strength = 0.035 + Math.random() * 0.025;

        volume.gain.setValueAtTime(strength, now);
        volume.gain.exponentialRampToValueAtTime(
            0.001,
            now + duration
        );

        noise.connect(filter);
        filter.connect(volume);
        volume.connect(audioContext.destination);

        noise.start(now);
        noise.stop(now + duration);
    }

    function playIntro() {
        introAudio.currentTime = 0;

        introAudio.play().catch(error => {
            console.warn("Audio playback failed:", error);
        });
    }

    return {
        playIntro,
        initializeKeyboard,
        playKey
    };

})();
