const welcomeTexts = [
  { main: "Yaz & Tú", sub: "Una historia que apenas comienza..." },
  { main: "Para Yaz", sub: "Cada momento contigo es especial." },
  { main: "Gracias, Yaz", sub: "Por ser parte de mi vida." }
];

let textIndex = 0;
const mainTextElement = document.getElementById("typingText");
const subTextElement = document.getElementById("subText");
const audio = document.getElementById("myAudio");
const playIcon = document.getElementById("mainPlayIcon");
const songTitle = document.getElementById("currentSongTitle");
const playerContainer = document.querySelector(".music-floater");

let currentPlayingKey = null;

// CANCIONES - CAMBIA LAS URL SEGÚN TUS MP3
const songs = {
  perfect: { url: "myAudio/Antes.mp3", title: "Antes que al mío - Los Claxons 💕" },
  thousand: { url: "myAudio/Llama.mp3", title: "Llama Gemela - Odisseo" },
  allofme: { url: "myAudio/Mezcla.mp3", title: "Surfistas del Sistema - Mezcla de magia con veneno" }
};

// CAMBIA ESTA FECHA POR EL DÍA ESPECIAL CON YAZ
// Formato: Año-Mes-Día (ejemplo: 2024-01-15)
const startDate = new Date("2025-11-22T00:00:00").getTime();

function changeText() {
  if (mainTextElement && subTextElement) {
    mainTextElement.style.opacity = 0;
    subTextElement.style.opacity = 0;

    setTimeout(() => {
      textIndex = (textIndex + 1) % welcomeTexts.length;
      mainTextElement.innerText = welcomeTexts[textIndex].main;
      subTextElement.innerText = welcomeTexts[textIndex].sub;

      mainTextElement.style.opacity = 1;
      subTextElement.style.opacity = 1;
    }, 500);
  }
}

let textInterval = setInterval(changeText, 3000);

function enterWebsite() {
  clearInterval(textInterval);

  const welcome = document.getElementById("welcomeScreen");
  const main = document.getElementById("mainContent");

  if (welcome && main) {
    welcome.style.opacity = "0";
    setTimeout(() => {
      welcome.style.display = "none";
      main.classList.add("show-content");
      
      if (audio) {
        audio.volume = 0.3;
        audio.play().catch(error => {
          console.log("Autoplay bloqueado");
        });
      }
    }, 800);
  }
}

function updateTimer() {
  const now = new Date().getTime();
  const distance = now - startDate;

  if (distance < 0) {
    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const daysElem = document.getElementById("days");
  const hoursElem = document.getElementById("hours");
  const minutesElem = document.getElementById("minutes");
  const secondsElem = document.getElementById("seconds");

  if (daysElem) daysElem.innerText = days < 10 ? "0" + days : days;
  if (hoursElem) hoursElem.innerText = hours < 10 ? "0" + hours : hours;
  if (minutesElem) minutesElem.innerText = minutes < 10 ? "0" + minutes : minutes;
  if (secondsElem) secondsElem.innerText = seconds < 10 ? "0" + seconds : seconds;
}

setInterval(updateTimer, 1000);
updateTimer();

window.addEventListener("scroll", reveal);
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}

setTimeout(reveal, 500);

function playSong(key) {
  const song = songs[key];
  if (!song) return;

  const playerBar = document.getElementById("playerBar");

  if (currentPlayingKey === key) {
    if (audio.paused) {
      audio.play().catch(e => console.log("Error:", e));
      if (playerBar) playerBar.classList.add("show-player");
      updatePlayerUI(true, song.title);
      updateListIcon(key, true);
    } else {
      audio.pause();
      if (playerBar) playerBar.classList.remove("show-player");
      updatePlayerUI(false, song.title);
      updateListIcon(key, false);
    }
  } else {
    currentPlayingKey = key;
    audio.src = song.url;
    audio.load();
    audio.play().catch(e => console.log("Error:", e));

    if (playerBar) playerBar.classList.add("show-player");
    updatePlayerUI(true, song.title);

    resetAllListIcons();
    updateListIcon(key, true);
  }
}

function toggleMusic() {
  if (!currentPlayingKey) {
    const firstSong = Object.keys(songs)[0];
    if (firstSong) {
      playSong(firstSong);
    }
    return;
  }

  const playerBar = document.getElementById("playerBar");

  if (audio.paused) {
    audio.play().catch(e => console.log("Error:", e));
    if (playerBar) playerBar.classList.add("show-player");
    updatePlayerUI(true);
    updateListIcon(currentPlayingKey, true);
  } else {
    audio.pause();
    if (playerBar) playerBar.classList.remove("show-player");
    updatePlayerUI(false);
    updateListIcon(currentPlayingKey, false);
  }
}

function updateListIcon(key, isPlaying) {
  const trackItem = document.getElementById(`track-${key}`);
  if (trackItem) {
    const icon = trackItem.querySelector('.track-icon i');
    if (icon) {
      if (isPlaying) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
      } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
      }
    }
    
    if (isPlaying) {
      trackItem.classList.add('playing');
    } else {
      trackItem.classList.remove('playing');
    }
  }
}

function resetAllListIcons() {
  document.querySelectorAll('.track-item').forEach(item => {
    item.classList.remove('playing');
    const icon = item.querySelector('.track-icon i');
    if (icon) {
      icon.classList.remove('fa-pause');
      icon.classList.add('fa-play');
    }
  });
}

function updatePlayerUI(isPlaying, title = null) {
  if (title && songTitle) {
    songTitle.innerText = title;
  }

  if (playIcon) {
    if (isPlaying) {
      playIcon.classList.remove("fa-play");
      playIcon.classList.add("fa-pause");
    } else {
      playIcon.classList.remove("fa-pause");
      playIcon.classList.add("fa-play");
    }
  }

  if (playerContainer) {
    if (isPlaying) {
      playerContainer.classList.add("music-playing");
    } else {
      playerContainer.classList.remove("music-playing");
    }
  }
}

function createHeartShower() {
  const container = document.body;
  const colors = ["#ec4899", "#a78bfa", "#d946ef", "#f472b6", "#c084fc"];
  const heartCount = 40;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("div");
    heart.classList.add("floating-flower");

    const icons = ['<i class="fas fa-heart"></i>', '<i class="fas fa-star"></i>'];
    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
    heart.innerHTML = randomIcon;

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    heart.style.color = randomColor;

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 25 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    heart.style.animationDelay = (Math.random() * 0.5) + "s";

    container.appendChild(heart);

    setTimeout(() => {
      if (heart && heart.remove) heart.remove();
    }, 6000);
  }

  if (navigator.vibrate) {
    navigator.vibrate(100);
  }
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

const loveIcon = document.getElementById("loveIcon");
if (loveIcon) {
  loveIcon.addEventListener("click", createHeartShower);
}

console.log("✨ Web para Yaz lista! ✨");