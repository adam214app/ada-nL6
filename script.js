const rarityConfig = [
  {
    key: "da7k",
    label: "الهطف",
    chance: 80,
    description: "كروت خفيفة ولقطات غريبة، بس كله بالحظ.",
    folder: "هطف",
    powerMin: 72,
    powerMax: 80,
    gradient: "linear-gradient(160deg, #44556f, #223349 55%, #101b28)",
  },
  {
    key: "normal",
    label: "العادي",
    chance: 13,
    description: "لعيبة محترمة ومفيدة في التشكيلة.",
    folder: "عادي",
    powerMin: 81,
    powerMax: 87,
    gradient: "linear-gradient(160deg, #157f79, #104d53 55%, #0d2530)",
  },
  {
    key: "rare",
    label: "النادر",
    chance: 5,
    description: "فرصة قليلة وكارت يفرق في المجموعة.",
    folder: "نادر",
    powerMin: 88,
    powerMax: 94,
    gradient: "linear-gradient(160deg, #6b8cff, #3540a6 55%, #14183c)",
  },
  {
    key: "how",
    label: "احا انت جبته ازاي",
    chance: 2,
    description: "سحبة شبه المستحيل ومفروض تتصور.",
    folder: "احا انت جبته ازاي",
    powerMin: 95,
    powerMax: 99,
    gradient: "linear-gradient(160deg, #ff6b57, #b61d49 55%, #3f0920)",
  },
];

const cardFilesByRarity = {
  da7k: [
    "Alexander-Arnold.png",
    "Bisseck.png",
    "Bruno Guimaraes.png",
    "Chukwuemeka.png",
    "David Raya.png",
    "Davies.png",
    "Diatta.png",
    "Doue.png",
    "Eze.png",
    "Foden.png",
    "Gravenberch.png",
    "Guler.png",
    "Hakimi.png",
    "Isak.png",
    "Khedira.png",
    "Kim Jung Min.png",
    "Kvaratskhelia.png",
    "Lee Kang In (1).png",
    "Lee Kang In.png",
    "Marseiler.png",
    "Mirahmetjan.png",
    "Musiala.png",
    "Naifi.png",
    "Piroe.png",
    "Rafael Leao.png",
    "Saliba (1).png",
    "Tchouameni.png",
    "van de Ven (1).png",
    "Ødegaard.png",
  ],
  normal: [
    "Benzema.png",
    "Bernardo Silva.png",
    "Cristiano Ronaldo (1).png",
    "Dimarco.png",
    "Eder Militao.png",
    "Griezmann.png",
    "Ibrahimovic (1).png",
    "Messi.png",
    "Raphinha (1).png",
    "Salah.png",
    "Saliba.png",
    "Sergio Busquets.png",
    "Sterling.png",
    "Suarez.png",
    "Valente.png",
    "van de Ven.png",
    "van Dijk.png",
    "Vieira.png",
    "Vini Jr. (1).png",
    "Vini Jr..png",
  ],
  rare: [
    "Antony.png",
    "Barcola.png",
    "Bellingham.png",
    "Bernardo Silva (1).png",
    "Bruno Fernandes.png",
    "Cristiano Ronaldo.png",
    "David Raya (1).png",
    "De Bruyne.png",
    "Dembele.png",
    "Diaz.png",
    "Donnarumma.png",
    "Dybala.png",
    "Foden (1).png",
    "Gravenberch (1).png",
    "Griezmann (1).png",
    "Kane.png",
    "Kante.png",
    "Lamine Yamal.png",
    "Lewandowski.png",
    "Mendy.png",
    "Messi (1).png",
    "Modric.png",
    "Neuer.png",
    "Nuno Mendes.png",
    "Olise.png",
    "Rafael Leao (1).png",
    "Rashford.png",
    "Simons.png",
    "Szoboszlai.png",
    "Vini Jr. (2).png",
    "Zaire-Emery.png",
  ],
  how: [
    "Batistuta.png",
    "Buffon.png",
    "Cafu.png",
    "Cantona.png",
    "Carles Puyol.png",
    "Crespo.png",
    "Cristiano Ronaldo (2).png",
    "Haaland.png",
    "Henry.png",
    "Ibrahimovic.png",
    "Iniesta.png",
    "Kaka.png",
    "Kroos.png",
    "Maradona.png",
    "Mbappe.png",
    "Messi (2).png",
    "Pedri.png",
    "Pele.png",
    "Pirlo.png",
    "Raphinha.png",
    "Roberto Carlos.png",
    "Ronaldinho.png",
    "Ronaldo.png",
    "van Dijk (1).png",
    "Vieira (1).png",
    "Xavi.png",
    "Zidane.png",
  ],
};

const stylePoolByRarity = {
  da7k: ["مرتجل", "متقلب", "مشاغب", "سريع", "غير متوقع"],
  normal: ["متوازن", "منظم", "فعال", "ثابت", "جماعي"],
  rare: ["نخبوي", "حاسم", "هجومي", "قائد", "راقي"],
  how: ["أسطوري", "مرعب", "كوني", "ملكي", "تاريخي"],
};

const skillPoolByRarity = {
  da7k: ["لمسة سريعة", "جري مباشر", "افتكاك مفاجئ", "تحرك ذكي", "مراوغة قصيرة"],
  normal: ["تمرير دقيق", "إنهاء مرتب", "تحكم ممتاز", "تمركز قوي", "عرضية نضيفة"],
  rare: ["تسديدة قاتلة", "رؤية ملعب", "مراوغة فخمة", "حسم كبير", "ضغط عالي"],
  how: ["هيمنة كاملة", "لمسة أسطورية", "ذكاء تاريخي", "قائد الجيل", "سحر كروي"],
};

const storageKey = "spin-card-arena-collection";

const spinButton = document.getElementById("spinButton");
const resetButton = document.getElementById("resetButton");
const cardReveal = document.getElementById("cardReveal");
const playerVisual = document.getElementById("playerVisual");
const playerImage = document.getElementById("playerImage");
const collectionGrid = document.getElementById("collectionGrid");
const statsGrid = document.getElementById("statsGrid");
const totalCards = document.getElementById("totalCards");
const lastPullText = document.getElementById("lastPullText");

let collection = loadCollection();
let isSpinning = false;

const cardsByRarity = Object.fromEntries(
  rarityConfig.map((rarity) => [
    rarity.key,
    (cardFilesByRarity[rarity.key] || []).map((fileName, index) => buildPlayerCard(rarity, fileName, index)),
  ])
);

function buildPlayerCard(rarity, fileName, index) {
  const name = formatPlayerName(fileName);
  const styles = stylePoolByRarity[rarity.key];
  const skills = skillPoolByRarity[rarity.key];

  return {
    name,
    title: `${rarity.label} edition`,
    power: computePower(rarity, fileName, index),
    style: styles[index % styles.length],
    skill: skills[index % skills.length],
    image: `${rarity.folder}/${fileName}`,
  };
}

function formatPlayerName(fileName) {
  return fileName
    .replace(/\.[^.]+$/, "")
    .replace(/\s+\(\d+\)$/, "")
    .replace(/\.\.(?=$)/, ".")
    .trim();
}

function computePower(rarity, fileName, index) {
  const spread = rarity.powerMax - rarity.powerMin + 1;
  const seed = Array.from(fileName).reduce((sum, char) => sum + char.charCodeAt(0), 0) + index * 17;
  return rarity.powerMin + (seed % spread);
}

function createId() {
  return `card-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadCollection() {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function saveCollection() {
  localStorage.setItem(storageKey, JSON.stringify(collection));
}

function weightedRandomRarity() {
  const roll = Math.random() * 100;
  let cumulative = 0;

  for (const rarity of rarityConfig) {
    cumulative += rarity.chance;
    if (roll <= cumulative) {
      return rarity;
    }
  }

  return rarityConfig[rarityConfig.length - 1];
}

function randomPlayerForRarity(rarityKey) {
  const pool = cardsByRarity[rarityKey];
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildCard() {
  const rarity = weightedRandomRarity();
  const player = randomPlayerForRarity(rarity.key);

  return {
    id: createId(),
    rarityKey: rarity.key,
    rarityLabel: rarity.label,
    gradient: rarity.gradient,
    pulledAt: new Date().toLocaleString("ar-EG"),
    ...player,
  };
}

function applyReveal(card) {
  playerImage.src = card.image;
  playerImage.alt = card.name;
  playerVisual.classList.remove("empty");
  lastPullText.textContent = card.name;
}

function renderStats() {
  const total = collection.length;
  totalCards.textContent = `${total} كارت`;

  statsGrid.innerHTML = rarityConfig
    .map((rarity) => {
      const count = collection.filter((card) => card.rarityKey === rarity.key).length;
      return `
        <div class="stat-chip">
          <span>${rarity.label}</span>
          <strong>${count}</strong>
        </div>
      `;
    })
    .join("");
}

function renderCollection() {
  collectionGrid.innerHTML = rarityConfig
    .map((rarity) => {
      const cards = collection.filter((card) => card.rarityKey === rarity.key).reverse();
      const items = cards.length
        ? cards
            .map(
              (card) => `
                <div class="mini-card">
                  <img src="${card.image}" alt="${card.name}">
                </div>
              `
            )
            .join("")
        : `<div class="empty-state">لسه ما جمعتش كروت من فئة ${rarity.label}.</div>`;

      return `
        <article class="collection-column">
          <h3>${rarity.label}</h3>
          <p>${rarity.description}</p>
          <div class="card-list">${items}</div>
        </article>
      `;
    })
    .join("");
}

function rerender() {
  renderStats();
  renderCollection();
}

function playSpinSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return;
  }

  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0.035;
  master.connect(context.destination);

  const now = context.currentTime;
  const notes = [
    { time: 0.00, frequency: 360, duration: 0.08 },
    { time: 0.10, frequency: 470, duration: 0.08 },
    { time: 0.20, frequency: 620, duration: 0.12 },
  ];

  notes.forEach((note) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(note.frequency, now + note.time);
    gain.gain.setValueAtTime(0.0001, now + note.time);
    gain.gain.exponentialRampToValueAtTime(1, now + note.time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.time + note.duration);
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start(now + note.time);
    oscillator.stop(now + note.time + note.duration);
  });

  window.setTimeout(() => {
    context.close().catch(() => {});
  }, 700);
}

function spinCard() {
  if (isSpinning) {
    return;
  }

  isSpinning = true;
  playSpinSound();
  spinButton.disabled = true;
  cardReveal.classList.remove("revealed", "idle");
  cardReveal.classList.add("spinning");
  lastPullText.textContent = "جاري السحب...";

  const card = buildCard();

  window.setTimeout(() => {
    cardReveal.classList.remove("spinning");
    cardReveal.classList.add("revealed");
    applyReveal(card);

    collection.push(card);
    saveCollection();
    rerender();

    isSpinning = false;
    spinButton.disabled = false;
  }, 1450);
}

function resetCollection() {
  collection = [];
  localStorage.removeItem(storageKey);
  cardReveal.classList.remove("revealed");
  cardReveal.classList.add("idle");
  playerImage.removeAttribute("src");
  playerImage.alt = "بطاقة اللاعب";
  playerVisual.classList.add("empty");
  lastPullText.textContent = "ولا سحبة لسه.";
  rerender();
}

spinButton.addEventListener("click", spinCard);
resetButton.addEventListener("click", resetCollection);

rerender();
