
// ==========================================
// MODULE: INTRO SEQUENCE
// ID: SYS-INTRO
// VERSION: 1.1.0
// ==========================================

const Intro = (() => {

    const messages = [
        "hey",
        "you there?",
        "hello, i know why you're here",
        "listen",
        "you don't know me, but i know you pretty well",
        "i want to help you",
        "don't ask why ;P",
        "ill give you access to the place everything happened",
        "thank me later"
    ];

    const output = document.getElementById("messages");
    const startButton = document.getElementById("start-button");
    const enterButton = document.getElementById("enter-button");

    const wait = (ms) =>
        new Promise(resolve => setTimeout(resolve, ms));

    const random = (min, max) =>
        Math.floor(Math.random() * (max - min + 1)) + min;


    async function typeMessage(text) {

        const line = document.createElement("p");
        line.className = "message";

        output.appendChild(line);

        for (let i = 0; i < text.length; i++) {

            line.textContent += text[i];

            AudioSystem.playKey();

            let delay = random(45, 85);

            if (text[i] === "," || text[i] === ";") {
                delay += random(100, 220);
            }

            if (text[i] === "." || text[i] === "?" || text[i] === "!") {
                delay += random(180, 350);
            }

            await wait(delay);
        }
    }

async function play() {
    
    AudioSystem.initializeKeyboard();

    AudioSystem.playIntro();

    startButton.classList.add("hidden");

    await wait(900);

        for (let i = 0; i < messages.length; i++) {

            await typeMessage(messages[i]);

            if (i < messages.length - 1) {
                await wait(random(850, 1450));
            }
        }

        await wait(650);

        enterButton.classList.add("visible");
    }


    function initialize() {
        startButton.addEventListener("click", play, { once: true });
    }


    return { initialize };

})();


// Initialize introduction
Intro.initialize();
