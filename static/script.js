

const openButton = document.getElementById("openButton");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let isTyping = false;

function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

// Escribir cualquier elemento poco a poco
async function typeElement(element) {
    const originalText = element.textContent;

    element.textContent = "";
    element.classList.add("typing");

    for (const character of originalText) {
        element.textContent += character;
        await wait(30);
    }
}

async function typeLetter() {
    if (isTyping) return;

    isTyping = true;

    // Escribir el saludo
    const title = letter.querySelector("h2");
    await typeElement(title);

    await wait(400);

    // Escribir todos los párrafos
    const paragraphs = letter.querySelectorAll("p");

    for (const paragraph of paragraphs) {
        await typeElement(paragraph);
        await wait(400);
    }

    isTyping = false;
}

openButton.addEventListener("click", function () {

    envelope.querySelector(".envelope-flap").style.transform =
        "rotateX(180deg)";

    openButton.style.display = "none";

    musicButton.classList.remove("hidden");

    music.play().catch(() => {
        musicButton.textContent = "♫ Reproducir música";
    });

    setTimeout(function () {

        letter.classList.remove("hidden");

        letter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        typeLetter();

    }, 900);

});

musicButton.addEventListener("click", function () {

    if (music.paused) {
        music.play();
        musicButton.textContent = "♫ Pausar música";
    } else {
        music.pause();
        musicButton.textContent = "♫ Reproducir música";
    }

});
