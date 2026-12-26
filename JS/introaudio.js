// ==========================================
// MODULE: AUDIO SYSTEM
// ID: SYS-AUDIO
// VERSION: 1.0.0
// ==========================================

const AudioSystem = (() => {

    const introAudio = new Audio("sound/introambient.mp3");

    introAudio.volume = 0.25;
    introAudio.loop = false;

    function playIntro() {
        introAudio.currentTime = 0;

        introAudio.play().catch(error => {
            console.warn("Audio playback failed:", error);
        });
    }

    return { playIntro };

})();
