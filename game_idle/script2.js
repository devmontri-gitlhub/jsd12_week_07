// --- 1. DOM Elements ---
const goldDisplay = document.getElementById('gold-count');
const cpsDisplay = document.getElementById('cps-count');
const gpsDisplay = document.getElementById('gps-count');

const clickBtn = document.getElementById('click-btn');

const clickUpgradeBtn = document.getElementById('buy-click-upgrade');
const clickPriceDisplay = document.getElementById('click-price');

const autoUpgradeBtn = document.getElementById('buy-auto-upgrade');
const autoPriceDisplay = document.getElementById('auto-price');

const toggleBtn = document.getElementById('btn-toggle');
const resetBtn = document.getElementById('btn-reset');

const mineCard = document.getElementById('mine-card');
const coinLayer = document.getElementById('coin-layer');

// Reset confirm modal
const resetModal = document.getElementById('reset-modal');
const resetCancelBtn = document.getElementById('btn-reset-cancel');
const resetConfirmBtn = document.getElementById('btn-reset-confirm');

// --- 2. State ---
let gold = 0;
let goldPerClick = 1;
let autoGoldPerSecond = 0;

let clickUpgradePrice = 10;
let autoUpgradePrice = 10;

let autoClickTimer = null;
let isRunning = false;

// --- 3. Effects ---
function spawnCoin(kind = "coin") {
  if (!coinLayer) return;

  const el = document.createElement('span');
  el.className = 'coin-pop';
  el.textContent = (kind === "bag") ? "💰" : "🪙";

  // position near the rock pile (right side) with randomness
  const x = 240 + Math.random() * 230;
  const y = 40 + Math.random() * 35;

  el.style.left = `${x}px`;
  el.style.bottom = `${y}px`;

  coinLayer.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

// NEW: spawn many bags (amount = gold gained)
function spawnManyBags(count, limit = 30) {
  const n = Math.max(0, Math.floor(count));
  const capped = Math.min(n, limit); // กันเครื่องช้า/กระตุก
  for (let i = 0; i < capped; i++) {
    // กระจายเวลาเล็กน้อยให้ดูเป็นเอฟเฟกต์
    setTimeout(() => spawnCoin("bag"), i * 20);
  }
}

function setAutoRunningVisual(running) {
  if (!mineCard) return;
  mineCard.classList.toggle('is-auto-running', running);
}

function triggerManualDig() {
  if (!mineCard) return;
  if (isRunning) return; // ถ้า auto ทำงานอยู่ ไม่ต้องกระตุก manual ซ้อน

  mineCard.classList.add('is-manual-dig');
  setTimeout(() => mineCard.classList.remove('is-manual-dig'), 320);
}

// --- 4. UI ---
function updateUI() {
  goldDisplay.innerText = Math.floor(gold);
  cpsDisplay.innerText = goldPerClick;
  gpsDisplay.innerText = autoGoldPerSecond;
  clickPriceDisplay.innerText = clickUpgradePrice;
  autoPriceDisplay.innerText = autoUpgradePrice;

  clickUpgradeBtn.disabled = gold < clickUpgradePrice;
  autoUpgradeBtn.disabled = gold < autoUpgradePrice;

  // toggle enable เมื่อมีผู้ช่วย (autoGoldPerSecond > 0) หรือกำลังรันอยู่
  toggleBtn.disabled = (autoGoldPerSecond === 0 && !isRunning);

  if (autoGoldPerSecond === 0 && !isRunning) {
    toggleBtn.innerText = "ต้องซื้อผู้ช่วยก่อน ถึง Auto Clicker จะทำงานได้";
  } else {
    toggleBtn.innerText = isRunning ? "หยุดออโต้คลิก" : "เริ่มออโต้คลิก";
  }
}

// --- 5. Auto control helpers ---
function startAuto() {
  if (isRunning) return;
  if (autoGoldPerSecond === 0) return;

  isRunning = true;
  setAutoRunningVisual(true);

  autoClickTimer = setInterval(() => {
    gold += autoGoldPerSecond;

    // Auto: เด้งถุงเงิน = จำนวนทองที่ได้ต่อ 1 วิ
    spawnManyBags(autoGoldPerSecond, 30); // เปลี่ยน 30 เป็น Infinity ได้

    updateUI();
  }, 1000);

  updateUI();
}

function stopAuto() {
  if (!isRunning) return;

  clearInterval(autoClickTimer);
  autoClickTimer = null;
  isRunning = false;

  setAutoRunningVisual(false);
  updateUI();
}

// --- 6. Manual click ---
clickBtn.addEventListener('click', () => {
  gold += goldPerClick;

  triggerManualDig();

  // Manual: เด้งถุงเงิน = จำนวนทองที่ได้ต่อ 1 คลิก
  spawnManyBags(goldPerClick, 30); // เปลี่ยน 30 เป็น Infinity ได้

  updateUI();
});

// --- 7. Upgrades ---
clickUpgradeBtn.addEventListener('click', () => {
  if (gold >= clickUpgradePrice) {
    gold -= clickUpgradePrice;
    goldPerClick += 1;
    clickUpgradePrice = Math.round(clickUpgradePrice * 1.5);
    updateUI();
  }
});

autoUpgradeBtn.addEventListener('click', () => {
  if (gold >= autoUpgradePrice) {
    gold -= autoUpgradePrice;
    autoGoldPerSecond += 1;
    autoUpgradePrice = Math.round(autoUpgradePrice * 1.5);

    updateUI();

    // ซื้อผู้ช่วยแล้วเริ่ม Auto ทันที
    startAuto();
  }
});

// --- 8. Toggle ---
function toggleAutoClicker() {
  if (!isRunning && autoGoldPerSecond === 0) {
    toggleBtn.disabled = true;
    toggleBtn.innerText = "ต้องซื้อผู้ช่วยก่อน";
    return;
  }

  if (isRunning) stopAuto();
  else startAuto();
}
window.toggleAutoClicker = toggleAutoClicker;

// --- 9. Reset game ---
function resetGame() {
  stopAuto();

  gold = 0;
  goldPerClick = 1;
  autoGoldPerSecond = 0;

  clickUpgradePrice = 10;
  autoUpgradePrice = 10;

  if (coinLayer) coinLayer.innerHTML = "";

  updateUI();
}

// --- 10. Reset confirm modal handlers ---
function openResetModal() {
  if (!resetModal) return;
  resetModal.classList.remove('hidden');
  resetModal.setAttribute('aria-hidden', 'false');
}

function closeResetModal() {
  if (!resetModal) return;
  resetModal.classList.add('hidden');
  resetModal.setAttribute('aria-hidden', 'true');
}

if (resetBtn) {
  resetBtn.addEventListener('click', openResetModal);
}

if (resetCancelBtn) {
  resetCancelBtn.addEventListener('click', closeResetModal);
}

if (resetConfirmBtn) {
  resetConfirmBtn.addEventListener('click', () => {
    resetGame();
    closeResetModal();
  });
}

// คลิกฉากหลัง (backdrop) เพื่อปิด modal
if (resetModal) {
  resetModal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal__backdrop')) closeResetModal();
  });
}

// กด Esc เพื่อปิด modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && resetModal && !resetModal.classList.contains('hidden')) {
    closeResetModal();
  }
});

// --- Init ---
updateUI();