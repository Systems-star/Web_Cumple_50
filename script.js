const eventDate = new Date("2026-06-28T12:00:00-05:00");

const opening = document.getElementById("opening");
const openInvitation = document.getElementById("openInvitation");
const birthdaySong = document.getElementById("birthdaySong");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const toast = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const confirmAttendance = document.getElementById("confirmAttendance");

// Link del chat de WhatsApp donde se enviará la confirmación.
const whatsappChatLink = "https://wa.me/qr/AU4ZGNKOFX3YF1";
const attendanceText = `Querida Juany Isabel,

Quiero expresarte con mucho cariño que estaré presente en este día tan importante y especial para ti, en el que celebras tus maravillosos 50 años de vida. Será una alegría poder acompañarte en una fecha tan significativa, llena de recuerdos, emociones, bendiciones y momentos inolvidables junto a las personas que te aprecian.

Cumplir 50 años es una etapa muy especial, porque representa experiencia, fortaleza, amor, aprendizajes y muchos logros alcanzados a lo largo del camino. Por eso, deseo que este día esté lleno de felicidad, sonrisas, abrazos sinceros y mucho amor de parte de todos los que tenemos el gusto de compartir contigo esta celebración.

Me siento muy contento de poder formar parte de este momento tan bonito en tu vida. Que Dios te siga bendiciendo con salud, alegría, paz y muchos años más de vida, para que sigas disfrutando de todo lo bueno que mereces.

Con mucho cariño, estaré presente para celebrar contigo tus 50 años y compartir este día tan especial.`;

const countdownNodes = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

let toastTimer;
let invitationOpened = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4200);
}

function updateMusicIcon() {
  musicIcon.textContent = birthdaySong.paused ? "♪" : "Ⅱ";
}

async function playSong() {
  try {
    await birthdaySong.play();
    updateMusicIcon();
  } catch (error) {
    showToast("Agrega el MP3 en assets/you-are-beautiful-james-blunt.mp3 y toca el botón de música.");
    updateMusicIcon();
  }
}

function createPetal() {
  const petal = document.createElement("span");
  const colors = ["#e0bac4", "#ead0c7", "#d2a5a7", "#f5ece9", "#ad6b7a"];
  const size = Math.floor(Math.random() * 16) + 10;
  const start = Math.random() * 100;
  const drift = Math.floor(Math.random() * 220) - 110;
  const duration = Math.random() * 4 + 6;

  petal.className = "petal";
  petal.style.left = `${start}vw`;
  petal.style.setProperty("--size", `${size}px`);
  petal.style.setProperty("--drift", `${drift}px`);
  petal.style.setProperty("--duration", `${duration}s`);
  petal.style.setProperty("--petal-color", colors[Math.floor(Math.random() * colors.length)]);

  document.body.appendChild(petal);
  petal.addEventListener("animationend", () => petal.remove());
}

function createFlower() {
  const flower = document.createElement("span");
  const colors = [
    { main: "#e69caf", edge: "#c96b86", light: "#f7d9e1" },
    { main: "#d9859a", edge: "#b85773", light: "#f3cbd6" },
    { main: "#efbdc8", edge: "#cc758d", light: "#fae2e8" }
  ];
  const palette = colors[Math.floor(Math.random() * colors.length)];
  const size = Math.floor(Math.random() * 28) + 44;
  const start = Math.random() * 100;
  const drift = Math.floor(Math.random() * 260) - 130;
  const duration = Math.random() * 5 + 9;

  flower.className = "flower";
  flower.style.left = `${start}vw`;
  flower.style.setProperty("--size", `${size}px`);
  flower.style.setProperty("--drift", `${drift}px`);
  flower.style.setProperty("--duration", `${duration}s`);
  flower.style.setProperty("--flower-color", palette.main);
  flower.style.setProperty("--flower-edge", palette.edge);
  flower.style.setProperty("--flower-light", palette.light);

  for (let index = 0; index < 5; index += 1) {
    const petal = document.createElement("span");
    petal.className = "flower__petal";
    petal.style.setProperty("--angle", `${index * 72}deg`);
    flower.appendChild(petal);
  }

  const center = document.createElement("span");
  center.className = "flower__center";
  flower.appendChild(center);

  document.body.appendChild(flower);
  flower.addEventListener("animationend", () => flower.remove());
}

function startPetalEffect() {
  for (let index = 0; index < 42; index += 1) {
    setTimeout(createPetal, index * 90);
  }

  for (let index = 0; index < 12; index += 1) {
    setTimeout(createFlower, index * 240);
  }

  setInterval(createPetal, 470);
  setInterval(createFlower, 1800);
}

function updateCountdown() {
  const now = new Date();
  const diff = Math.max(eventDate - now, 0);
  const seconds = Math.floor(diff / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  countdownNodes.days.textContent = String(days).padStart(2, "0");
  countdownNodes.hours.textContent = String(hours).padStart(2, "0");
  countdownNodes.minutes.textContent = String(minutes).padStart(2, "0");
  countdownNodes.seconds.textContent = String(remainingSeconds).padStart(2, "0");
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function setupGallery() {
  document.querySelectorAll(".photo-card").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.dataset.full;
      const alt = button.querySelector("img").alt;
      lightboxImage.src = image;
      lightboxImage.alt = alt;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

function setupAttendanceConfirmation() {
  if (!confirmAttendance) {
    return;
  }

  confirmAttendance.addEventListener("click", () => {
    const separator = whatsappChatLink.includes("?") ? "&" : "?";
    const whatsappUrl = `${whatsappChatLink}${separator}text=${encodeURIComponent(attendanceText)}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
}

openInvitation.addEventListener("click", () => {
  if (invitationOpened) {
    return;
  }

  invitationOpened = true;
  openInvitation.disabled = true;
  opening.classList.add("is-opening");
  playSong();
  startPetalEffect();

  setTimeout(() => {
    opening.classList.add("is-hidden");
  }, 850);
});

musicToggle.addEventListener("click", () => {
  if (birthdaySong.paused) {
    playSong();
    return;
  }

  birthdaySong.pause();
  updateMusicIcon();
});

birthdaySong.addEventListener("play", updateMusicIcon);
birthdaySong.addEventListener("pause", updateMusicIcon);

updateCountdown();
setInterval(updateCountdown, 1000);
setupRevealAnimations();
setupGallery();
setupAttendanceConfirmation();
