
// =========================
// LETTER CONTENT
// =========================

const letters = [
    {
        number: "01 — A SPECIAL DAY",
        title: "Haiii Nabila 😋",
        text: `Happy birthday!

On this special day, may you continue to grow into an even better person—one who upholds their self-worth and honor.

Thank you for being my friend all this time; I truly value you. Love you more!

Enjoy your special day. You deserve all the happiness in the world! ❤️`
    },
    {
        number: "02 — THANK YOU",
        title: "Thank You",
        text: `I just want to say thank you for holding on this far, until you’ve reached your birth month once again this year.`
    },
    {
        number: "03 — WITH LOVE",
        title: "My Wishes For You",
        text: `In this month of your birth, I hope you remain under God’s protection.

May good things always come your way, and may your noble aspirations be fulfilled—may the path toward them be made easy during this blessed month.

Keep growing and flourishing; I am always proud of your achievements, and—as I’ve said before—I will always be right behind you.

I will always support you, no matter what.`
    }
];

let currentLetter = 0;


// =========================
// OPENING ENVELOPE
// =========================

function openEnvelope() {
    const envelope = document.querySelector(".envelope");

    if (!envelope) return;

    envelope.classList.add("open");

    setTimeout(() => {
        showScreen("mainMenu");
    }, 1000);
}


// =========================
// SCREEN NAVIGATION
// =========================

function showScreen(screenName) {
    const targetScreen = document.getElementById(screenName);

    if (!targetScreen) {
        console.error("Halaman tidak ditemukan:", screenName);
        return;
    }

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    targetScreen.classList.add("active");

    if (screenName === "letterPage") {
        currentLetter = 0;
        updateLetter();
    }
}


// =========================
// LETTER DISPLAY
// =========================

function updateLetter() {
    const letter = letters[currentLetter];

    if (!letter) return;

    document.getElementById("letterNumber").textContent = letter.number;
    document.getElementById("letterTitle").textContent = letter.title;
    document.getElementById("letterText").textContent = letter.text;

    document.getElementById("letterCounter").textContent =
        `${currentLetter + 1} / ${letters.length}`;

    const letterCard = document.querySelector(".letter-card");

    if (letterCard) {
        letterCard.classList.remove("slide-1", "slide-2", "slide-3");
        letterCard.classList.add(`slide-${currentLetter + 1}`);
    }
}


// =========================
// PREVIOUS & NEXT LETTER
// =========================

function changeLetter(direction) {
    const nextLetter = currentLetter + direction;

    if (nextLetter < 0 || nextLetter >= letters.length) {
        return;
    }

    currentLetter = nextLetter;
    updateLetter();
}


// =========================
// MUSIC PLAYER
// =========================

function updateMusicUI() {
    const music = document.getElementById("birthdayMusic");
    const musicButton = document.getElementById("musicButton");
    const vinyl = document.getElementById("vinyl");

    if (!music) return;

    if (musicButton) {
        musicButton.textContent = music.paused
            ? "▶ Play Music"
            : "❚❚ Pause Music";
    }

    if (vinyl) {
        vinyl.classList.toggle("playing", !music.paused);
    }
}

function toggleMusic() {
    const music = document.getElementById("birthdayMusic");

    if (!music) return;

    if (music.paused) {
        music.play()
            .then(updateMusicUI)
            .catch(error => {
                console.error("Music gagal diputar:", error);
            });
    } else {
        music.pause();
        updateMusicUI();
    }
}


// =========================
// MUSIC EVENT LISTENERS
// =========================

const birthdayMusic = document.getElementById("birthdayMusic");

if (birthdayMusic) {
    birthdayMusic.addEventListener("play", updateMusicUI);
    birthdayMusic.addEventListener("pause", updateMusicUI);
    birthdayMusic.addEventListener("ended", updateMusicUI);
}
