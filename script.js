/* LOADER HILANG OTOMATIS */
window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".loader").style.display = "none";
    }, 1500);
});

/* TYPING ANIMATION */
const words = ["Mahasiswa TI"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    currentWord = words[i];

    if (isDeleting) {
        j--;
    } else {
        j++;
    }

    document.querySelector(".typing").textContent =
        currentWord.substring(0, j);

    if (!isDeleting && j === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i++;

        if (i === words.length) {
            i = 0;
        }
    }

    setTimeout(type, isDeleting ? 80 : 150);
}

type();

/* SCROLL ANIMATION (ScrollReveal) */
ScrollReveal().reveal(".hero-text", {
    distance: "60px",
    duration: 1200,
    origin: "left"
});

ScrollReveal().reveal(".hero-img", {
    distance: "60px",
    duration: 1200,
    origin: "right"
});

ScrollReveal().reveal("section", {
    distance: "50px",
    duration: 1000,
    interval: 200
});

ScrollReveal().reveal(".card", {
    distance: "40px",
    duration: 1000,
    interval: 200,
    origin: "bottom"
});

/* VIDEO PLAYER */
const video = document.getElementById("projectVideo");
const overlay = document.getElementById("videoOverlay");
const playPauseBtn = document.getElementById("playPauseBtn");
const playToggleBtn = document.getElementById("playToggleBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

if (video && overlay && playPauseBtn && playToggleBtn && fullscreenBtn) {
    const updatePlayUi = () => {
        const isPlaying = !video.paused;
        playPauseBtn.textContent = isPlaying ? "❚❚" : "▶";
        playToggleBtn.textContent = isPlaying ? "Pause" : "Play";
        overlay.style.opacity = isPlaying ? "0" : "1";
        overlay.style.pointerEvents = isPlaying ? "none" : "auto";
    };

    const togglePlay = () => {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    };

    playPauseBtn.addEventListener("click", togglePlay);
    playToggleBtn.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    video.addEventListener("play", updatePlayUi);
    video.addEventListener("pause", updatePlayUi);
    video.addEventListener("ended", updatePlayUi);

    fullscreenBtn.addEventListener("click", () => {
        if (!document.fullscreenElement) {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (video.webkitRequestFullscreen) {
                video.webkitRequestFullscreen();
            } else if (video.msRequestFullscreen) {
                video.msRequestFullscreen();
            }
        } else if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    });

    video.addEventListener("dblclick", () => {
        if (!document.fullscreenElement) {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            }
        } else if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    });

    updatePlayUi();
}

/* CONTACT FORM */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const toastNotification = document.getElementById("toastNotification");

function showToast() {
    if (!toastNotification) return;

    toastNotification.classList.remove("show");
    void toastNotification.offsetWidth;
    toastNotification.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toastNotification.classList.remove("show");
    }, 3200);
}

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const recipientEmail = "raihansagala4@gmail.com";

        const subject = encodeURIComponent(`Pesan dari portfolio - ${name}`);
        const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);

        window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
        formStatus.textContent = "Pesan berhasil dipersiapkan...";
        showToast();
        contactForm.reset();
    });
}