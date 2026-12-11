// ==========================================
// DATA RIWAYAT PENDIDIKAN (GUNAKAN FOTO ANDA)
// ==========================================
const EDUCATION_DATA = [
  {
    id: "kuliah",
    level: "kuliah",
    badge: "S1 INFORMATIKA • KAMPUS",
    title: "Universitas Gunadarma",
    period: "2026 – Sekarang",
    address: "Jl. Margonda Raya No. 100, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424",
    image: "assets/gunadarma.jpeg",
    note: "Menempuh pendidikan S1 Informatika dengan fokus pengembangan web modern, algoritma, dan aplikasi interaktif."
  },
  {
    id: "sma",
    level: "sma",
    badge: "SMA • LULUSAN 2024",
    title: "SMA Perguruan Rakyat 1 Jakarta",
    period: "Lulusan 2024",
    address: "Jl. Yon Zikon 14, RT. 04/RW. 06, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640",
    image: "assets/smaypr.jpeg",
    note: "Menyelesaikan pendidikan menengah atas di Jakarta Selatan."
  },
  {
    id: "smp",
    level: "smp",
    badge: "SMP • LULUSAN 2023",
    title: "SMP Negeri 254 Jakarta",
    period: "Lulusan 2023",
    address: "Jl. Gandaria V No. 4, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
    image: "assets/smpn254.jpeg",
    note: "Menempuh pendidikan menengah pertama di kawasan Jagakarsa, Jakarta Selatan."
  },
  {
    id: "sd",
    level: "sd",
    badge: "SD • LULUSAN 2020",
    title: "SDN Jagakarsa 05 Pagi",
    period: "Lulusan 2020",
    address: "Jl. Sirsak No. 67, RT. 001/RW. 002, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
    image: "assets/sdn05.jpeg",
    note: "Pendidikan dasar di SDN Jagakarsa 05 Pagi, Jakarta Selatan."
  }
];

// ==========================================
// OPSIONAL: KONEKSI SUPABASE ONLINE LEADERBOARD
// Isi dua baris di bawah jika ingin skor tersimpan lintas perangkat secara real-time.
// Tabel SQL yang dibutuhkan:
// create table leaderboard (
//   id bigint generated always as identity primary key,
//   game text not null,
//   player_name text not null,
//   score int not null,
//   created_at timestamptz default now()
// );
// ==========================================
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

// ==========================================
// EFEK SUARA KOTO SEDERHANA (WEB AUDIO API)
// ==========================================
let soundEnabled = true;
function playKotoTone(freq = 587.33, duration = 0.16) {
  if (!soundEnabled) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

const btnSound = document.getElementById("btn-sound");
if (btnSound) {
  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    btnSound.textContent = soundEnabled ? "♪ Suara: ON" : "♪ Suara: OFF";
    if (soundEnabled) playKotoTone(659.25);
  });
}

// ==========================================
// ANIMASI KELOPAK SAKURA DI CANVAS
// ==========================================
(function initSakura() {
  const canvas = document.getElementById("sakura-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let petals = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetals() {
    const count = Math.min(36, Math.floor(window.innerWidth / 40));
    petals = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 4 + Math.random() * 5,
      vx: -0.6 - Math.random() * 0.8,
      vy: 0.7 + Math.random() * 1.2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of petals) {
      p.x += p.vx + Math.sin(p.y * 0.015) * 0.4;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.y > canvas.height + 12) {
        p.y = -12;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -12) p.x = canvas.width + 12;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = "rgba(255, 158, 198, 0.55)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }

  resize();
  createPetals();
  tick();
  window.addEventListener("resize", () => {
    resize();
    createPetals();
  });
})();

// ==========================================
// SCROLL REVEAL & INTERAKSI STATISTIK
// ==========================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.05 }
);
document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    el.classList.add("visible");
  }
});

const statDetail = document.getElementById("stat-detail");
document.querySelectorAll(".stat-card").forEach((card) => {
  card.addEventListener("click", () => {
    playKotoTone(523.25);
    document.querySelectorAll(".stat-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    if (statDetail) statDetail.textContent = card.dataset.info;
  });
});

// ==========================================
// MODAL PROFIL MEISHI
// ==========================================
const profileModal = document.getElementById("profile-modal");
function openProfileModal() {
  if (!profileModal) return;
  playKotoTone(783.99);
  profileModal.classList.add("open");
  profileModal.setAttribute("aria-hidden", "false");
}
function closeProfileModal() {
  if (!profileModal) return;
  profileModal.classList.remove("open");
  profileModal.setAttribute("aria-hidden", "true");
}

document.getElementById("btn-open-profile")?.addEventListener("click", openProfileModal);
document.getElementById("btn-modal-id")?.addEventListener("click", openProfileModal);
const profileCardTrigger = document.getElementById("open-profile-from-card");
profileCardTrigger?.addEventListener("click", openProfileModal);
profileCardTrigger?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") openProfileModal();
});

profileModal?.querySelectorAll("[data-close-modal='true']").forEach((el) => {
  el.addEventListener("click", closeProfileModal);
});

// ==========================================
// RENDER & FILTER RIWAYAT PENDIDIKAN
// ==========================================
const eduGrid = document.getElementById("edu-grid");
const eduModal = document.getElementById("edu-modal");
const eduModalImg = document.getElementById("edu-modal-img");
const eduModalPeriod = document.getElementById("edu-modal-period");
const eduModalTitle = document.getElementById("edu-modal-title");
const eduModalAddress = document.getElementById("edu-modal-address");
const eduModalNote = document.getElementById("edu-modal-note");
const copyFeedback = document.getElementById("copy-feedback");
let activeAddressToCopy = "";

function renderEducation(filter = "all") {
  if (!eduGrid) return;
  const list = filter === "all"
    ? EDUCATION_DATA
    : EDUCATION_DATA.filter((item) => item.level === filter);

  eduGrid.innerHTML = list
    .map(
      (item) => `
      <article class="edu-card">
        <div class="edu-thumb">
          <img src="${item.image}" alt="${item.title}" />
        </div>
        <div class="edu-body">
          <span class="edu-year">${item.badge} • ${item.period}</span>
          <h3>${item.title}</h3>
          <p class="edu-addr">${item.address}</p>
          <div class="edu-actions">
            <button class="btn-secondary sm" type="button" data-edu-id="${item.id}">
              Detail &amp; Salin Alamat
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  eduGrid.querySelectorAll("[data-edu-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = EDUCATION_DATA.find((d) => d.id === btn.dataset.eduId);
      if (!target || !eduModal) return;
      playKotoTone(587.33);
      activeAddressToCopy = target.address;
      if (copyFeedback) copyFeedback.textContent = "";
      if (eduModalImg) {
        eduModalImg.src = target.image;
        eduModalImg.alt = target.title;
      }
      if (eduModalPeriod) eduModalPeriod.textContent = `${target.badge} (${target.period})`;
      if (eduModalTitle) eduModalTitle.textContent = target.title;
      if (eduModalAddress) eduModalAddress.textContent = target.address;
      if (eduModalNote) eduModalNote.textContent = target.note;
      eduModal.classList.add("open");
      eduModal.setAttribute("aria-hidden", "false");
    });
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    playKotoTone(493.88);
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderEducation(btn.dataset.filter);
  });
});

function closeEduModal() {
  if (!eduModal) return;
  eduModal.classList.remove("open");
  eduModal.setAttribute("aria-hidden", "true");
}

eduModal?.querySelectorAll("[data-close-edu='true']").forEach((el) => {
  el.addEventListener("click", closeEduModal);
});

document.getElementById("btn-copy-address")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(activeAddressToCopy);
    if (copyFeedback) copyFeedback.textContent = "Alamat berhasil disalin!";
  } catch {
    if (copyFeedback) copyFeedback.textContent = "Gagal menyalin otomatis.";
  }
});

renderEducation("all");

// ==========================================
// LEADERBOARD (LOCAL STORAGE + OPSIONAL SUPABASE)
// ==========================================
const STORAGE_KEY = "alfredo_dojo_scores_v1";
const GAME_LABELS = {
  sakura: "Sakura Slash (Poin)",
  reflex: "Daruma Reflex (Poin Kecepatan)",
  memory: "Kanji Code Match (Poin)"
};

let currentGame = "sakura";
const lbList = document.getElementById("leaderboard-list");
const lbGameLabel = document.getElementById("lb-game-label");
const personalBestEl = document.getElementById("personal-best");
const playerNameInput = document.getElementById("player-name");
const lbStatus = document.getElementById("lb-status");

function loadLocalScores() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  return {
    sakura: [
      { name: "AlfredoSan", score: 140 },
      { name: "Kenji_JP", score: 95 },
      { name: "RikaChan", score: 70 }
    ],
    reflex: [
      { name: "AlfredoSan", score: 420 },
      { name: "TakumiDev", score: 360 },
      { name: "Sora_99", score: 290 }
    ],
    memory: [
      { name: "AlfredoSan", score: 130 },
      { name: "HanaCode", score: 100 },
      { name: "Yuta_08", score: 80 }
    ]
  };
}

let scoresStore = loadLocalScores();

function saveLocalScores() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scoresStore));
}

async function fetchLeaderboard(game) {
  if (!lbList) return;
  if (lbGameLabel) lbGameLabel.textContent = `Game: ${GAME_LABELS[game]}`;
  let rows = [...(scoresStore[game] || [])];

  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?game=eq.${game}&select=player_name,score&order=score.desc&limit=8`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`
          }
        }
      );
      if (res.ok) {
        const remote = await res.json();
        rows = remote.map((r) => ({ name: r.player_name, score: r.score }));
        if (lbStatus) lbStatus.textContent = "● ONLINE SYNC ACTIVE";
      }
    } catch {
      if (lbStatus) lbStatus.textContent = "● LOCAL FALLBACK";
    }
  }

  rows.sort((a, b) => b.score - a.score);
  const top = rows.slice(0, 8);
  const currentPlayer = ((playerNameInput && playerNameInput.value) || "Player").trim();
  const mine = top.find((r) => r.name.toLowerCase() === currentPlayer.toLowerCase());
  if (personalBestEl) personalBestEl.textContent = mine ? mine.score : 0;

  lbList.innerHTML = top
    .map(
      (r, idx) => `
      <li class="lb-item">
        <span>#${idx + 1} <strong>${escapeHtml(r.name)}</strong></span>
        <span>${r.score} pts</span>
      </li>
    `
    )
    .join("");
}

async function submitScore(game, score) {
  if (score <= 0) return;
  const name = ((playerNameInput && playerNameInput.value) || "Player").trim() || "Player";
  scoresStore[game] = scoresStore[game] || [];
  scoresStore[game].push({ name, score });
  scoresStore[game].sort((a, b) => b.score - a.score);
  scoresStore[game] = scoresStore[game].slice(0, 15);
  saveLocalScores();

  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/leaderboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ game, player_name: name, score })
      });
    } catch {
      // Abaikan jika offline; skor lokal tetap tersimpan
    }
  }

  await fetchLeaderboard(game);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

playerNameInput?.addEventListener("input", () => fetchLeaderboard(currentGame));

// ==========================================
// TAB GAME & 3 MINI GAMES
// ==========================================
document.querySelectorAll(".game-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    playKotoTone(587.33);
    document.querySelectorAll(".game-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".game-box").forEach((b) => b.classList.remove("active"));
    tab.classList.add("active");
    currentGame = tab.dataset.game;
    document.getElementById(`game-${currentGame}`)?.classList.add("active");
    fetchLeaderboard(currentGame);
  });
});

// GAME 1: SAKURA SLASH
const sakuraArena = document.getElementById("sakura-arena");
const sakuraScoreEl = document.getElementById("sakura-score");
const sakuraTimeEl = document.getElementById("sakura-time");
let sakuraTimer = null;
let spawnTimer = null;
let sakuraScore = 0;

document.getElementById("btn-start-sakura")?.addEventListener("click", () => {
  if (!sakuraArena) return;
  clearInterval(sakuraTimer);
  clearInterval(spawnTimer);
  sakuraArena.innerHTML = "";
  sakuraScore = 0;
  let timeLeft = 20;
  if (sakuraScoreEl) sakuraScoreEl.textContent = "0";
  if (sakuraTimeEl) sakuraTimeEl.textContent = "20";
  playKotoTone(659.25);

  spawnTimer = setInterval(() => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "target-item";
    const roll = Math.random();
    let symbol = "🌸";
    let pts = 10;
    if (roll > 0.78) {
      symbol = "★";
      pts = 25;
    } else if (roll < 0.22) {
      symbol = "💣";
      pts = -15;
    }
    el.textContent = symbol;
    el.style.left = `${8 + Math.random() * 82}%`;
    el.style.top = `${10 + Math.random() * 72}%`;

    el.addEventListener("click", () => {
      sakuraScore = Math.max(0, sakuraScore + pts);
      if (sakuraScoreEl) sakuraScoreEl.textContent = String(sakuraScore);
      playKotoTone(pts > 0 ? 783.99 : 220);
      el.remove();
    });

    sakuraArena.appendChild(el);
    setTimeout(() => el.remove(), 1350);
  }, 520);

  sakuraTimer = setInterval(async () => {
    timeLeft -= 1;
    if (sakuraTimeEl) sakuraTimeEl.textContent = String(timeLeft);
    if (timeLeft <= 0) {
      clearInterval(sakuraTimer);
      clearInterval(spawnTimer);
      sakuraArena.innerHTML = `<div style="padding:24px;text-align:center;">Selesai! Skor akhir: <strong>${sakuraScore}</strong></div>`;
      await submitScore("sakura", sakuraScore);
    }
  }, 1000);
});

// GAME 2: DARUMA REFLEX
const darumaPad = document.getElementById("daruma-pad");
const darumaText = document.getElementById("daruma-text");
const reflexRoundEl = document.getElementById("reflex-round");
const reflexAvgEl = document.getElementById("reflex-avg");

let reflexActive = false;
let darumaReady = false;
let signalTime = 0;
let reflexRound = 0;
let times = [];
let waitTimeout = null;

function scheduleDarumaRound() {
  darumaReady = false;
  darumaPad?.classList.remove("ready");
  if (darumaText) darumaText.textContent = "Tunggu warna EMAS...";
  const delay = 900 + Math.random() * 1600;
  waitTimeout = setTimeout(() => {
    if (!reflexActive) return;
    darumaReady = true;
    signalTime = performance.now();
    darumaPad?.classList.add("ready");
    if (darumaText) darumaText.textContent = "KLIK SEKARANG! (金)";
    playKotoTone(880, 0.1);
  }, delay);
}

document.getElementById("btn-start-reflex")?.addEventListener("click", () => {
  clearTimeout(waitTimeout);
  reflexActive = true;
  reflexRound = 0;
  times = [];
  if (reflexRoundEl) reflexRoundEl.textContent = "0/5";
  if (reflexAvgEl) reflexAvgEl.textContent = "-";
  scheduleDarumaRound();
});

darumaPad?.addEventListener("click", async () => {
  if (!reflexActive) return;
  if (!darumaReady) {
    if (darumaText) darumaText.textContent = "Terlalu cepat! Tunggu warna emas.";
    return;
  }
  const ms = Math.round(performance.now() - signalTime);
  times.push(ms);
  reflexRound += 1;
  if (reflexRoundEl) reflexRoundEl.textContent = `${reflexRound}/5`;
  const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
  if (reflexAvgEl) reflexAvgEl.textContent = String(avg);
  playKotoTone(659.25);

  if (reflexRound >= 5) {
    reflexActive = false;
    darumaPad.classList.remove("ready");
    if (darumaText) darumaText.textContent = `Selesai! Rata-rata ${avg} ms`;
    const score = Math.max(20, Math.round(60000 / Math.max(120, avg)));
    await submitScore("reflex", score);
  } else {
    scheduleDarumaRound();
  }
});

// GAME 3: KANJI CODE MATCH
const memoryGrid = document.getElementById("memory-grid");
const memoryPairsEl = document.getElementById("memory-pairs");
const memoryMovesEl = document.getElementById("memory-moves");
const SYMBOLS = ["侍", "桜", "雷", "{ }", "</>", "AI"];
let flipped = [];
let matchedCount = 0;
let moves = 0;

function initMemoryGame() {
  if (!memoryGrid) return;
  const deck = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
  flipped = [];
  matchedCount = 0;
  moves = 0;
  if (memoryPairsEl) memoryPairsEl.textContent = "0/6";
  if (memoryMovesEl) memoryMovesEl.textContent = "0";
  memoryGrid.innerHTML = "";

  deck.forEach((sym) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.textContent = "？";
    card.dataset.sym = sym;

    card.addEventListener("click", async () => {
      if (
        card.classList.contains("revealed") ||
        card.classList.contains("matched") ||
        flipped.length === 2
      ) return;

      card.classList.add("revealed");
      card.textContent = sym;
      flipped.push(card);
      playKotoTone(587.33, 0.1);

      if (flipped.length === 2) {
        moves += 1;
        if (memoryMovesEl) memoryMovesEl.textContent = String(moves);
        const [a, b] = flipped;
        if (a.dataset.sym === b.dataset.sym) {
          a.classList.add("matched");
          b.classList.add("matched");
          matchedCount += 1;
          if (memoryPairsEl) memoryPairsEl.textContent = `${matchedCount}/6`;
          flipped = [];

          if (matchedCount === SYMBOLS.length) {
            const score = Math.max(30, 240 - moves * 10);
            await submitScore("memory", score);
          }
        } else {
          setTimeout(() => {
            a.classList.remove("revealed");
            b.classList.remove("revealed");
            a.textContent = "？";
            b.textContent = "？";
            flipped = [];
          }, 550);
        }
      }
    });

    memoryGrid.appendChild(card);
  });
}

document.getElementById("btn-start-memory")?.addEventListener("click", initMemoryGame);

initMemoryGame();
fetchLeaderboard(currentGame);