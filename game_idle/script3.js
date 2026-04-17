// --- State ---
let gold = 0;

// event window (แดดดีมาก x2)
let eventStartTime = "15:00";
let eventEndTime = "16:00";

// time mode
let timeMode = "api";          // "api" | "manual"
let manualTimeHHMM = "00:00";  // from <input type="time">
let manualSeconds = 0;

// auto click (sprinkler)
let hasSprinkler = false;
let sprinklerIntervalId = null;

// --- Event check ---
function checkEvent(currentTime) {
  const hours = currentTime.getHours();
  const minutes = currentTime.getMinutes();
  const timeValue = `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}`;

  const statusDisplay = document.getElementById("event-status");
  const multiDisplay = document.getElementById("multiplier");

  if (timeValue >= eventStartTime && timeValue < eventEndTime) {
    statusDisplay.innerText = "สภาพอากาศ: ✨ แดดดีมาก (ผลผลิต x2) ✨";
    statusDisplay.className = "status-event";
    multiDisplay.innerText = "x2";
    return 2;
  } else {
    statusDisplay.innerText = "สภาพอากาศ: ปกติ";
    statusDisplay.className = "status-normal";
    multiDisplay.innerText = "x1";
    return 1;
  }
}

// --- Time helpers ---
function getCurrentGameDate() {
  if (timeMode === "api") return new Date();

  // manual mode: build a Date from manual HH:MM + manualSeconds
  const [h, m] = manualTimeHHMM.split(":").map(Number);
  const d = new Date();
  d.setHours(h || 0, m || 0, manualSeconds || 0, 0);
  return d;
}

function renderTimeAndEvent() {
  const d = getCurrentGameDate();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");

  document.getElementById("current-time").innerText = `${hh}:${mm}:${ss}`;
  checkEvent(d);
}

// --- Gold ---
function addGold(baseAmount) {
  const multiplier = checkEvent(getCurrentGameDate());
  gold += baseAmount * multiplier;
  updateUI();
}

function updateUI() {
  document.getElementById("gold").innerText = Math.floor(gold);

  const plant = document.getElementById("plant-avatar");
  const level = document.getElementById("garden-level");

  if (gold >= 1000) {
    plant.innerText = "🌳";
    level.innerText = "ป่าอุดมสมบูรณ์";
  } else if (gold >= 500) {
    plant.innerText = "🌲";
    level.innerText = "สวนขนาดใหญ่";
  } else if (gold >= 100) {
    plant.innerText = "🌻";
    level.innerText = "สวนดอกไม้";
  } else {
    plant.innerText = "🌱";
    level.innerText = "เริ่มต้น";
  }

  // update shop button state
  const buyBtn = document.getElementById("buy-auto-click");
  if (hasSprinkler) {
    buyBtn.disabled = true;
    buyBtn.innerText = "ติดตั้งสปริงเกอร์แล้ว ✅";
  } else if (gold < 50) {
    buyBtn.disabled = true;
    buyBtn.innerText = "ติดตั้งสปริงเกอร์ (ราคา 50)";
  } else {
    buyBtn.disabled = false;
    buyBtn.innerText = "ติดตั้งสปริงเกอร์ (ราคา 50)";
  }
}

// --- UI actions ---
function toggleTimeMode() {
  const modeSelect = document.getElementById("time-mode");
  const manualInput = document.getElementById("manual-time-input");

  timeMode = modeSelect.value; // "api" or "manual"

  if (timeMode === "manual") {
    manualInput.disabled = false;

    // default manual time = current real time (HH:MM)
    const now = new Date();
    manualTimeHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;
    manualInput.value = manualTimeHHMM;
    manualSeconds = now.getSeconds();
  } else {
    manualInput.disabled = true;
  }

  renderTimeAndEvent();
}

// --- Shop ---
function buySprinkler() {
  if (hasSprinkler) return;
  if (gold < 50) return;

  gold -= 50;
  hasSprinkler = true;

  // auto add gold every 1 second
  sprinklerIntervalId = setInterval(() => addGold(1), 1000);

  updateUI();
}

// --- Init ---
document.addEventListener("DOMContentLoaded", () => {
  // wire buttons
  document.getElementById("click-btn").addEventListener("click", () => addGold(1));
  document.getElementById("buy-auto-click").addEventListener("click", buySprinkler);

  // manual time input
  document.getElementById("manual-time-input").addEventListener("input", (e) => {
    manualTimeHHMM = e.target.value || "00:00";
    manualSeconds = 0;
    renderTimeAndEvent();
  });

  // tick time
  setInterval(() => {
    if (timeMode === "manual") {
      manualSeconds = (manualSeconds + 1) % 60;
    }
    renderTimeAndEvent();
  }, 1000);

  // initial paint
  updateUI();
  renderTimeAndEvent();
});