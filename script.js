
const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");

/* OPEN WEBSITE */

openBtn.addEventListener("click", async () => {

    // Play music
    try {
        await music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } catch (error) {
        console.log("Musik belum bisa diputar.");
    }

    // Chocolate falling animation
    const icons = ["🤎", "🤍", "✨", "⭐", "♡", "🍫"];

    for (let i = 0; i < 80; i++) {

        const item = document.createElement("div");

        item.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        item.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 6500);

    }

    // Opening transition
    setTimeout(() => {

        opening.style.opacity = "0";
        opening.style.transition = "1s ease";

        setTimeout(() => {

            opening.style.display = "none";

            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1500);

});


/* READ MY LETTER BUTTON */

memoryBtn.addEventListener("click", () => {

    const letter = document.getElementById("letter");

    if (letter) {

        letter.scrollIntoView({
            behavior: "smooth"
        });

    }

});


/* MUSIC BUTTON */

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.innerHTML = "⏸ Pause Music";

        } catch (error) {

            console.log("Musik gagal diputar.");

        }

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});


/* FLOATING HEARTS */

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const icons = ["🤎", "♡", "♥", "✨"];

    heart.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 18 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 8 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);

}

setInterval(createHeart, 900);


/* INITIAL */

console.log("Happy Birthday Fathir 🤎");
console.log("Made with love by M.");

/* END */
