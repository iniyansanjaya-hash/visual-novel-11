// === DATA CERITA ===
// Nanti kalau sudah ada gambar, tinggal isi nama filenya di 'bgImage' atau 'sprite'
// Contoh: bgImage: "bg_desa_malam.png", sprite: "yansa_senyum.png"
const story = {
  start: {
    bg: "linear-gradient(180deg, #10141d 0%, #1c222d 60%, #0d0f14 100%)",
    bgImage: "",
    sprite: "",
    speaker: "Kamu",
    text: "Malam ini sendu, persis seperti suasana hatiku, benar? Aku sedang gundah namun malam ini sahabatku berulang tahun, aku menyayanginya, aku menyukai nya.",
    next: "scene2"
  },
  scene2: {
    bg: "linear-gradient(180deg, #141922 0%, #232a36 60%, #0f1117 100%)",
    bgImage: "",
    sprite: "",
    speaker: "Yansa",
    text: "A-Aku tidak percaya... Kamu b-benar-benar datang d-dan... Kue ulang tahun?^^",
    next: "scene3"
  },
  scene3: {
    bg: "linear-gradient(180deg, #141922 0%, #232a36 60%, #0f1117 100%)",
    bgImage: "",
    sprite: "",
    speaker: "Kamu",
    text: "Yansa terlihat gembira malam ini apalagi tatkala kini kue ulang tahun kecil yang tadi kubawa ada di tangannya, matanya berbinar, aku tersenyum namun dapat dengan jelas kurasakan logam pisau yang ada di sakuku, malam ini aku akan mengakhirinya, karena monster ini tidak semestinya berada disini.",
    choices: [
      { text: "\"Selamat ulang tahun, Yansa. Kamu... senang?\"", target: "tanya_kabar" },
      { text: "\"Kamu bukan Yansa, kan?\"", target: "curiga" }
    ]
  },
  tanya_kabar: {
    bg: "linear-gradient(180deg, #161b24 0%, #202733 60%, #0d0f14 100%)",
    bgImage: "",
    sprite: "",
    speaker: "Yansa",
    text: "Tentu saja! M-Mana hadiahku? Konsep u-ulang tahun bagi para manusia, seharusnya k-k-kamu juga membawa h-hadiah untukku malam ini selain kue dan... pisau disakumu.",
    next: "scene4"
  },
  curiga: {
    bg: "linear-gradient(180deg, #18141c 0%, #261e2c 60%, #0e0b10 100%)",
    bgImage: "",
    sprite: "",
    speaker: "Yansa",
    text: "M-memangnya itu penting? Bukankah k-kita teman? aku tahu kamu m-menyukaiku— ah maksudku Y-Yansa, k-kamu menyukainya, dan kurasa aku j-j-juga menyukai mu^^",
    next: "scene4"
  },
  scene4: {
    bg: "linear-gradient(180deg, #10141d 0%, #1c222d 60%, #0d0f14 100%)",
    bgImage: "",
    sprite: "",
    speaker: "Yansa",
    text: "Jadi, h-haruskah kita tiup lilin ini b-b-bersama dan buat p-permohonan?",
    next: "end"
  },
  end: {
    bg: "#0b0d12",
    bgImage: "",
    sprite: "",
    speaker: "Sistem",
    text: "— Senyum Yansa tak kunjung pudar bahkan tatkala angin malam di tepi sungai malam itu meniup mati cahaya jingga dari lilinnya. Akhir Demo  —",
    next: "home"
  }
};

// === VARIABEL & ELEMEN ===
let currentScene = "start";
let typingTimer = null;
let isTyping = false;
let fullText = "";

const bgLayer = document.getElementById("bg-layer");
const charSprite = document.getElementById("char-sprite");
const homeScreen = document.getElementById("home-screen");
const storyScreen = document.getElementById("story-screen");
const speakerEl = document.getElementById("speaker-name");
const textEl = document.getElementById("dialogue-text");
const choicesBox = document.getElementById("choices-box");
const tapHint = document.getElementById("tap-hint");

// === FUNGSI NAVIGASI ===
function startGame() {
  homeScreen.classList.add("hidden");
  storyScreen.classList.remove("hidden");
  renderScene("start");
}

function goHome() {
  clearInterval(typingTimer);
  isTyping = false;
  storyScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
  charSprite.classList.add("hidden");
  bgLayer.style.backgroundImage = "none";
  bgLayer.style.background = "linear-gradient(180deg, #10141d 0%, #1c222d 60%, #0d0f14 100%)";
}

// === FUNGSI MENAMPILKAN ADEGAN ===
function renderScene(sceneId) {
  if (sceneId === "home") {
    goHome();
    return;
  }

  currentScene = sceneId;
  const scene = story[sceneId];

  // Atur Background (Gambar atau Gradasi)
  if (scene.bgImage) {
    bgLayer.style.background = `url('${scene.bgImage}') center/cover no-repeat`;
  } else {
    bgLayer.style.background = scene.bg || "#111318";
  }

  // Atur Gambar Karakter (Sprite)
  if (scene.sprite) {
    charSprite.src = scene.sprite;
    charSprite.classList.remove("hidden");
  } else {
    charSprite.classList.add("hidden");
  }

  speakerEl.textContent = scene.speaker;
  choicesBox.innerHTML = "";
  tapHint.style.display = "none";

  // Jalankan efek teks mengetik
  typeText(scene.text, () => {
    if (scene.choices) {
      scene.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = choice.text;
        btn.onclick = (e) => {
          e.stopPropagation();
          renderScene(choice.target);
        };
        choicesBox.appendChild(btn);
      });
    } else {
      tapHint.style.display = "block";
    }
  });
}

// === EFEK MENGETIK ===
function typeText(text, onComplete) {
  clearInterval(typingTimer);
  isTyping = true;
  fullText = text;
  textEl.textContent = "";
  let index = 0;

  typingTimer = setInterval(() => {
    textEl.textContent += text.charAt(index);
    index++;

    if (index >= text.length) {
      clearInterval(typingTimer);
      isTyping = false;
      if (onComplete) onComplete();
    }
  }, 28); // Kecepatan ketik (makin kecil makin cepat)
}

// === SAAT KOTAK DIALOG DI-TAP ===
function handleDialogueClick() {
  const scene = story[currentScene];

  // Kalau masih mengetik, langsung tampilkan semua teksnya
  if (isTyping) {
    clearInterval(typingTimer);
    isTyping = false;
    textEl.textContent = fullText;

    if (scene.choices) {
      choicesBox.innerHTML = "";
      scene.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = choice.text;
        btn.onclick = (e) => {
          e.stopPropagation();
          renderScene(choice.target);
        };
        choicesBox.appendChild(btn);
      });
    } else {
      tapHint.style.display = "block";
    }
    return;
  }

  // Kalau sudah selesai mengetik dan tidak ada pilihan, lanjut ke adegan berikutnya
  if (!scene.choices && scene.next) {
    renderScene(scene.next);
  }
}
