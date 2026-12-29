const ELEMENTS = [
  { number: 1, symbol: "H", name: "Hydrogen", ar: "هيدروجين", category: "nonmetal", row: 1, col: 1 },
  { number: 2, symbol: "He", name: "Helium", ar: "هيليوم", category: "noble", row: 1, col: 18 },
  { number: 3, symbol: "Li", name: "Lithium", ar: "ليثيوم", category: "alkali", row: 2, col: 1 },
  { number: 4, symbol: "Be", name: "Beryllium", ar: "بريليوم", category: "alkaline", row: 2, col: 2 },
  { number: 5, symbol: "B", name: "Boron", ar: "بورون", category: "metalloid", row: 2, col: 13 },
  { number: 6, symbol: "C", name: "Carbon",ar: "كربون", category: "nonmetal", row: 2, col: 14 },
  { number: 7, symbol: "N", name: "Nitrogen", ar: "نيتوجين", category: "nonmetal", row: 2, col: 15 },
  { number: 8, symbol: "O", name: "Oxygen", ar: "أكسجين", category: "nonmetal", row: 2, col: 16 },
  { number: 9, symbol: "F", name: "Fluorine", ar: "فلور", category: "nonmetal", row: 2, col: 17 },
  { number: 10, symbol: "Ne", name: "Neon", ar: "نيون", category: "noble", row: 2, col: 18 },
  { number: 11, symbol: "Na", name: "Sodium", ar: "صوديوم", category: "alkali", row: 3, col: 1 },
  { number: 12, symbol: "Mg", name: "Magnesium", ar: "مغنيسيوم", category: "alkaline", row: 3, col: 2 },
  { number: 13, symbol: "Al", name: "Aluminum", ar: "ألومنيوم", category: "post-transition", row: 3, col: 13 },
  { number: 14, symbol: "Si", name: "Silicon", ar: "سيليكون", category: "metalloid", row: 3, col: 14 },
  { number: 15, symbol: "P", name: "Phosphorus", ar: "فسفور", category: "nonmetal", row: 3, col: 15 },
  { number: 16, symbol: "S", name: "Sulfur", ar: "كبريت", category: "nonmetal", row: 3, col: 16 },
  { number: 17, symbol: "Cl", name: "Chlorine", ar: "كلور", category: "nonmetal", row: 3, col: 17 },
  { number: 18, symbol: "Ar", name: "Argon", ar: "أرجون", category: "noble", row: 3, col: 18 },
  { number: 19, symbol: "K", name: "Potassium", ar: "بوتاسيوم", category: "alkali", row: 4, col: 1 },
  { number: 20, symbol: "Ca", name: "Calcium", ar: "كالسيوم", category: "alkaline", row: 4, col: 2 },
  { number: 21, symbol: "Sc", name: "Scandium", ar: "سكانديوم", category: "transition", row: 4, col: 3 },
  { number: 22, symbol: "Ti", name: "Titanium", ar: "تيتانيوم", category: "transition", row: 4, col: 4 },
  { number: 23, symbol: "V", name: "Vanadium", ar: "فاناديوم", category: "transition", row: 4, col: 5 },
  { number: 24, symbol: "Cr", name: "Chromium", ar: "كروم", category: "transition", row: 4, col: 6 },
  { number: 25, symbol: "Mn", name: "Manganese", ar: "منغنيز", category: "transition", row: 4, col: 7 },
  { number: 26, symbol: "Fe", name: "Iron", ar: "حديد", category: "transition", row: 4, col: 8 },
  { number: 27, symbol: "Co", name: "Cobalt", ar: "كوبالت", category: "transition", row: 4, col: 9 },
  { number: 28, symbol: "Ni", name: "Nickel", ar: "نيكل", category: "transition", row: 4, col: 10 },
  { number: 29, symbol: "Cu", name: "Copper", ar: "نحاس", category: "transition", row: 4, col: 11 },
  { number: 30, symbol: "Zn", name: "Zinc", ar: "زنك", category: "transition", row: 4, col: 12 },
  { number: 31, symbol: "Ga", name: "Gallium", ar: "غاليوم", category: "post-transition", row: 4, col: 13 },
  { number: 32, symbol: "Ge", name: "Germanium", ar: "جرمانيوم", category: "metalloid", row: 4, col: 14 },
  { number: 33, symbol: "As", name: "Arsenic", ar: "زرنيخ", category: "metalloid", row: 4, col: 15 },
  { number: 34, symbol: "Se", name: "Selenium", ar: "سيلينيوم", category: "nonmetal", row: 4, col: 16 },
  { number: 35, symbol: "Br", name: "Bromine", ar: "بروم", category: "nonmetal", row: 4, col: 17 },
  { number: 36, symbol: "Kr", name: "Krypton", ar: "كريبتون", category: "noble", row: 4, col: 18 },
  { number: 37, symbol: "Rb", name: "Rubidium", ar: "روبيديوم", category: "alkali", row: 5, col: 1 },
  { number: 38, symbol: "Sr", name: "Strontium", ar: "سترونتيوم", category: "alkaline", row: 5, col: 2 },
  { number: 39, symbol: "Y", name: "Yttrium",ar: "إتريوم", category:  "transition", row: 5, col: 3 },
  { number: 40, symbol: "Zr", name: "Zirconium", ar: "زركونيوم", category: "transition", row: 5, col: 4 },
  { number: 41, symbol: "Nb", name: "Niobium", ar: "نيوبيوم", category: "transition", row: 5, col: 5 },
  { number: 42, symbol: "Mo", name: "Molybdenum", ar: "موليبدينوم", category: "transition", row: 5, col: 6 },
  { number: 43, symbol: "Tc", name: "Technetium", ar: "تكنيشيوم", category: "transition", row: 5, col: 7 },
  { number: 44, symbol: "Ru", name: "Ruthenium", ar: "روثينيوم", category: "transition", row: 5, col: 8 },
  { number: 45, symbol: "Rh", name: "Rhodium", ar: "روديوم", category: "transition", row: 5, col: 9 },
  { number: 46, symbol: "Pd", name: "Palladium", ar: "بالاديوم", category: "transition", row: 5, col: 10 },
  { number: 47, symbol: "Ag", name: "Silver", ar: "فضة", category: "transition", row: 5, col: 11 },
  { number: 48, symbol: "Cd", name: "Cadmium", ar: "كادميوم", category: "transition", row: 5, col: 12 },
  { number: 49, symbol: "In", name: "Indium", ar: "إنديوم", category: "post-transition", row: 5, col: 13 },
  { number: 50, symbol: "Sn", name: "Tin", ar: "قصدير", category: "post-transition", row: 5, col: 14 },
  { number: 51, symbol: "Sb", name: "Antimony", ar: "أنتيمون", category: "metalloid", row: 5, col: 15 },
  { number: 52, symbol: "Te", name: "Tellurium", ar: "تيلوريوم", category: "metalloid", row: 5, col: 16 },
  { number: 53, symbol: "I", name: "Iodine", ar: "يود", category: "nonmetal", row: 5, col: 17 },
  { number: 54, symbol: "Xe", name: "Xenon", ar: "زينون", category: "noble", row: 5, col: 18 },
  { number: 55, symbol: "Cs", name: "Cesium", ar: "سيزيوم", category: "alkali", row: 6, col: 1 },
  { number: 56, symbol: "Ba", name: "Barium", ar: "باريوم", category: "alkaline", row: 6, col: 2 },
  { number: 57, symbol: "La", name: "Lanthanum", ar: "لانثانوم", category: "lanthanide", row: 8.8, col: 3.5 },
  { number: 58, symbol: "Ce", name: "Cerium", ar: "سيريوم", category: "lanthanide", row: 8.8, col: 4.5 },
  { number: 59, symbol: "Pr", name: "Praseodymium", ar: "براسيوديميوم", category: "lanthanide", row: 8.8, col: 5.5 },
  { number: 60, symbol: "Nd", name: "Neodymium", ar: "بيوديميوم", category: "lanthanide", row: 8.8, col: 6.5 },
  { number: 61, symbol: "Pm", name: "Promethium", ar: "بروميثيوم", category: "lanthanide", row: 8.8, col: 7.5 },
  { number: 62, symbol: "Sm", name: "Samarium", ar: "ساماريوم", category: "lanthanide", row: 8.8, col: 8.5 },
  { number: 63, symbol: "Eu", name: "Europium", ar: "يوروبيوم", category: "lanthanide", row: 8.8, col: 9.5 },
  { number: 64, symbol: "Gd", name: "Gadolinium", ar: "غادولينيوم", category: "lanthanide", row: 8.8, col: 10.5 },
  { number: 65, symbol: "Tb", name: "Terbium", ar: "تيربيوم", category: "lanthanide", row: 8.8, col: 11.5 },
  { number: 66, symbol: "Dy", name: "Dysprosium", ar: "ديسبروسيوم", category: "lanthanide", row: 8.8, col: 12.5 },
  { number: 67, symbol: "Ho", name: "Holmium", ar: "هولميوم", category: "lanthanide", row: 8.8, col: 13.5 },
  { number: 68, symbol: "Er", name: "Erbium", ar: "إربيوم", category: "lanthanide", row: 8.8, col: 14.5 },
  { number: 69, symbol: "Tm", name: "Thulium", ar: "ثوليوم", category: "lanthanide", row: 8.8, col: 15.5 },
  { number: 70, symbol: "Yb", name: "Ytterbium", ar: "إيتربيوم", category: "lanthanide", row: 8.8, col: 16.5 },
  { number: 71, symbol: "Lu", name: "Lutetium", ar: "لوتيتيوم", category: "lanthanide", row: 8.8, col: 17.5 },
  { number: 72, symbol: "Hf", name: "Hafnium", ar: "هافنيوم", category: "transition", row: 6, col: 4 },
  { number: 73, symbol: "Ta", name: "Tantalum", ar: "تانتالوم", category: "transition", row: 6, col: 5 },
  { number: 74, symbol: "W", name: "Tungsten", ar: "تنجستن", category: "transition", row: 6, col: 6 },
  { number: 75, symbol: "Re", name: "Rhenium", ar: "رينيوم", category: "transition", row: 6, col: 7 },
  { number: 76, symbol: "Os", name: "Osmium", ar: "أوزميوم", category: "transition", row: 6, col: 8 },
  { number: 77, symbol: "Ir", name: "Iridium", ar: "إيريديوم", category: "transition", row: 6, col: 9 },
  { number: 78, symbol: "Pt", name: "Platinum", ar: "بلاتين", category: "transition", row: 6, col: 10 },
  { number: 79, symbol: "Au", name: "Gold", ar: "ذهب", category: "transition", row: 6, col: 11 },
  { number: 80, symbol: "Hg", name: "Mercury", ar: "زئبق", category: "transition", row: 6, col: 12 },
  { number: 81, symbol: "Tl", name: "Thallium", ar: "ثاليوم", category: "post-transition", row: 6, col: 13 },
  { number: 82, symbol: "Pb", name: "Lead", ar: "رصاص", category: "post-transition", row: 6, col: 14 },
  { number: 83, symbol: "Bi", name: "Bismuth", ar: "بزموت", category: "post-transition", row: 6, col: 15 },
  { number: 84, symbol: "Po", name: "Polonium", ar: "بولونيوم", category: "metalloid", row: 6, col: 16 },
  { number: 85, symbol: "At", name: "Astatine", ar: "أستاتين", category: "metalloid", row: 6, col: 17 },
  { number: 86, symbol: "Rn", name: "Radon", ar: "رادون", category: "noble", row: 6, col: 18 },
  { number: 87, symbol: "Fr", name: "Francium", ar: "فرنسيوم", category: "alkali", row: 7, col: 1 },
  { number: 88, symbol: "Ra", name: "Radium", ar: "راديوم", category: "alkaline", row: 7, col: 2 },
  { number: 89, symbol: "Ac", name: "Actinium", ar: "أكتينيوم", category: "actinide", row: 9.9, col: 3.5 },
  { number: 90, symbol: "Th", name: "Thorium", ar: "ثوريوم", category: "actinide", row: 9.9, col: 4.5 },
  { number: 91, symbol: "Pa", name: "Protactinium", ar: "بروتأكتينيوم", category: "actinide", row: 9.9, col: 5.5 },
  { number: 92, symbol: "U", name: "Uranium", ar: "يورانيوم", category: "actinide", row: 9.9, col: 6.5 },
  { number: 93, symbol: "Np", name: "Neptunium", ar: "نبتونيوم", category: "actinide", row: 9.9, col: 7.5 },
  { number: 94, symbol: "Pu", name: "Plutonium", ar: "بلوتونيوم", category: "actinide", row: 9.9, col: 8.5 },
  { number: 95, symbol: "Am", name: "Americium", ar: "أمريسيوم", category: "actinide", row: 9.9, col: 9.5 },
  { number: 96, symbol: "Cm", name: "Curium", ar: "كوريوم", category: "actinide", row: 9.9, col: 10.5 },
  { number: 97, symbol: "Bk", name: "Berkelium", ar: "بركيليوم", category: "actinide", row: 9.9, col: 11.5 },
  { number: 98, symbol: "Cf", name: "Californium", ar: "كاليفورنيوم", category: "actinide", row: 9.9, col: 12.5 },
  { number: 99, symbol: "Es", name: "Einsteinium", ar: "أينشتاينيوم", category: "actinide", row: 9.9, col: 13.5 },
  { number: 100, symbol: "Fm", name: "Fermium", ar: "فرميوم", category: "actinide", row: 9.9, col: 14.5 },
  { number: 101, symbol: "Md", name: "Mendelevium", ar: "مندليفيوم", category: "actinide", row: 9.9, col: 15.5 },
  { number: 102, symbol: "No", name: "Nobelium", ar: "نوبليوم", category: "actinide", row: 9.9, col: 16.5 },
  { number: 103, symbol: "Lr", name: "Lawrencium", ar: "لورنسيوم", category: "actinide", row: 9.9, col: 17.5 },
  { number: 104, symbol: "Rf", name: "Rutherfordium", ar: "رذرفورديوم", category: "transition", row: 7, col: 4 },
  { number: 105, symbol: "Db", name: "Dubnium", ar: "دوبنيوم", category: "transition", row: 7, col: 5 },
  { number: 106, symbol: "Sg", name: "Seaborgium", ar: "سيبورغيوم", category: "transition", row: 7, col: 6 },
  { number: 107, symbol: "Bh", name: "Bohrium", ar: "بوريوم", category: "transition", row: 7, col: 7 },
  { number: 108, symbol: "Hs", name: "Hassium", ar: "هاسيوم", category: "transition", row: 7, col: 8 },
  { number: 109, symbol: "Mt", name: "Meitnerium", ar: "مايتنريوم", category: "transition", row: 7, col: 9 },
  { number: 110, symbol: "Ds", name: "Darmstadtium", ar: "دارمشتاتيوم", category: "transition", row: 7, col: 10 },
  { number: 111, symbol: "Rg", name: "Roentgenium", ar: "رونتجينيوم", category: "transition", row: 7, col: 11 },
  { number: 112, symbol: "Cn", name: "Copernicium", ar: "كوبرنيسيوم", category: "transition", row: 7, col: 12 },
  { number: 113, symbol: "Nh", name: "Nihonium", ar: "نيهونيوم", category: "post-transition", row: 7, col: 13 },
  { number: 114, symbol: "Fl", name: "Flerovium", ar: "فليروفيوم", category: "post-transition", row: 7, col: 14 },
  { number: 115, symbol: "Mc", name: "Moscovium", ar: "موسكوفيوم", category: "post-transition", row: 7, col: 15 },
  { number: 116, symbol: "Lv", name: "Livermorium", ar: "ليفرموريوم", category: "post-transition", row: 7, col: 16 },
  { number: 117, symbol: "Ts", name: "Tennessine", ar: "تينيسين", category: "metalloid", row: 7, col: 17 },
  { number: 118, symbol: "Og", name: "Oganesson", ar: "أوغانيسون", category: "noble", row: 7, col: 18 }
];

const container = document.getElementById("elements-container");
const cameraEl = document.getElementById("camera");
const template = document.getElementById("element");
const buttons = Array.from(document.querySelectorAll(".mode-btn"));
const modal = document.getElementById("element-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalCard = document.getElementById("modal-card");
const closeModalBtn = document.getElementById("close-modal");
const modalNumber =  document.getElementById("modal-number");
const modalSymbol = document.getElementById("modal-symbol");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");

const CATEGORY_AR ={
  nonmetal: "لافلز",
  noble: "غاز نبيل",
  alkali: "فلز قلوي",
  alkaline: "فلز قلوي ارضي",
  metalloid: "شبه فلز",
  transition: "فلز انتقالي",
  "post-transition": "فلز بعد انتقالي",
  lanthanide: "لانثانيد",
  actinide: "اكتينيد"
};
function getCategoryLabel(category){
  return CATEGORY_AR[category] || category;
}

const cards = [];
let currentMode = "table";
let rotX = 0;
let rotY = 0;
let zoom = 1;
let isDragging = false;
let pointerMoved = false;
let startX = 0;
let startY = 0;

function randomStartTransform() {
  const x = (Math.random() - 0.5) * 2600;
  const y = (Math.random() - 0.5) * 2000;
  const z = (Math.random() - 0.5) * 2600;
  const rx = (Math.random() - 0.5) * 360;
  const ry = (Math.random() - 0.5) * 360;
  return { x, y, z, rx, ry };
}

function getLayoutTransform(elData, index, total, mode) {
  const s = window.innerWidth <= 768 ? 0.55 : 1;
  if (mode === "table") {
    const gapX = 128 * s;
    const gapY = 158 * s;
    const x = (elData.col - 9.5) * gapX;
    const y = (elData.row - 5.4) * gapY;
    return { x, y, z: 0, rx: 0, ry: 0 };
  }

  if (mode === "sphere") {
    const radius = 640 * s;
    const phi = Math.acos(-1 + (2 * index + 1) / total);
    const theta = Math.sqrt(total * Math.PI) * phi;
    const x = radius * Math.cos(theta) * Math.sin(phi);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(theta) * Math.sin(phi);
    const ry = (theta * 180) / Math.PI - 90;
    const rx = 90 - (phi * 180) / Math.PI;
    return { x, y, z, rx, ry };
  }

  if (mode === "helix") {
    const radius = 520 * s;
    const angleStep = 0.28;
    const theta = index * angleStep;
    const x = radius * Math.cos(theta);
    const z = radius * Math.sin(theta);
    const y = (index - total / 2) * 14 * s;
    const ry = (-theta * 180) / Math.PI - 90;
    return { x, y, z, rx: 0, ry };
  }

  // grid (5x5x5)
  const cols = 5;
  const rows = 5;
  const spacingX = 210 * s;
  const spacingY = 210 * s;
  const spacingZ = 240 * s;
  const gx = index % cols;
  const gy = Math.floor(index / cols) % rows;
  const gz = Math.floor(index / (cols * rows));
  const x = (gx - (cols - 1) / 2) * spacingX;
  const y = (gy - (rows - 1) / 2) * spacingY;
  const z = (gz - 2.3) * spacingZ;
  return { x, y, z, rx: 0, ry: 0 };
}

function applyCardTransform(cardObj, t) {
  cardObj.el.style.transform =
    `translate3d(${t.x.toFixed(2)}px, ${t.y.toFixed(2)}px, ${t.z.toFixed(2)}px) ` +
    `rotateY(${t.ry.toFixed(2)}deg) rotateX(${t.rx.toFixed(2)}deg)`;
}

function updateCamera() {
  cameraEl.style.transform =
    `scale(${zoom.toFixed(3)}) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
}

function animateCardsTo(mode, duration = 1100) {
  const startTime = performance.now();
  const total = cards.length;

  cards.forEach((cardObj) => {
    cardObj.from = { ...cardObj.current };
    cardObj.to = getLayoutTransform(cardObj.data, cardObj.index, total, mode);
  });

  function step(now) {
    const rawT = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - rawT, 3);

    cards.forEach((cardObj) => {
      cardObj.current = {
        x: cardObj.from.x + (cardObj.to.x - cardObj.from.x) * ease,
        y: cardObj.from.y + (cardObj.to.y - cardObj.from.y) * ease,
        z: cardObj.from.z + (cardObj.to.z - cardObj.from.z) * ease,
        rx: cardObj.from.rx + (cardObj.to.rx - cardObj.from.rx) * ease,
        ry: cardObj.from.ry + (cardObj.to.ry - cardObj.from.ry) * ease
      };
      applyCardTransform(cardObj, cardObj.current);
    });

    if (rawT < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function init() {
  ELEMENTS.forEach((item, index) => {
    const clone = template.content.cloneNode(true);
    const cardEl = clone.querySelector(".element");
    cardEl.dataset.color = item.category;
    cardEl.querySelector(".element-number").textContent = item.number;
    cardEl.querySelector(".element-symbol").textContent = item.symbol;
    cardEl.querySelector(".element-title").textContent = item.ar || item.name;
    cardEl.querySelector(".element-description").textContent = getCategoryLabel(item.category);
    const startPose = randomStartTransform();
    const cardObj = {
      el: cardEl,
      data: item,
      index,
      current: startPose,
      from: startPose,
      to: startPose
    };

    applyCardTransform(cardObj, startPose);
    cardEl.addEventListener("click", () => {
      if (pointerMoved) return;
      modalCard.dataset.color = item.category;
      modalNumber.textContent = `#${item.number}`;
      modalSymbol.textContent = item.symbol;
      modalTitle.textContent = item.ar || item.name;
      modalCategory.textContent = `الفئة: ${getCategoryLabel(item.category)}`;
      modalCard.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
      modal.classList.remove("hidden");
      modal.setAttribute("aria-hidden", "false");
    });

    cards.push(cardObj);
    container.appendChild(clone);
  });

  updateCamera();
  animateCardsTo(currentMode, 1300);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      if (!mode) return;
      currentMode = mode;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      animateCardsTo(currentMode, 1100);
    });
  });

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#controls")) return;
    isDragging = true;
    pointerMoved = false;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) pointerMoved = true;
    startX = e.clientX;
    startY = e.clientY;
    rotY += dx * 0.35;
    rotX -= dy * 0.35;
    rotX = Math.max(-75, Math.min(75, rotX));
    updateCamera();
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoom += e.deltaY * -0.0008;
      zoom = Math.max(0.35, Math.min(2.2, zoom));
      updateCamera();
    },
    { passive: false }
  );
  function closeModal() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  modalCard.addEventListener("pointermove", (e) => {
    const rect = modalCard.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const tiltY = px * 28;
    const tiltX = -py * 28;
    modalCard.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(1.03)`;
  });

  modalCard.addEventListener("pointerleave", () => {
    modalCard.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  });

}

init();