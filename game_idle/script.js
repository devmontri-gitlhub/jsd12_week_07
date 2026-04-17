

// --- 1. อ้างอิง DOM Elements ---
const goldDisplay = document.getElementById('gold-count');
const cpsDisplay = document.getElementById('cps-count');
const gpsDisplay = document.getElementById('gps-count');
const clickBtn = document.getElementById('click-btn');

const clickUpgradeBtn = document.getElementById('buy-click-upgrade');
const clickPriceDisplay = document.getElementById('click-price');

const autoUpgradeBtn = document.getElementById('buy-auto-upgrade');
const autoPriceDisplay = document.getElementById('auto-price');


// --- 2. ตั้งค่าตัวแปรเริ่มต้น (State) ---
// ตัวแปรสำหรับเก็บจำนวนทอง, พลังการคลิก, และทองอัตโนมัติ
let gold = 0;
let goldPerClick = 1;
let autoGoldPerSecond = 0;

let clickUpgradePrice = 10;
let autoUpgradePrice = 10;

let autoClickTimer = null;
let isRunning = false;
const toggleBtn = document.getElementById('btn-toggle');



// --- 3. ฟังก์ชันหลัก ---

// ฟังก์ชันอัปเดตหน้าจอ (เรียกใช้บ่อยๆ เพื่อให้เลขเปลี่ยน)
function updateUI() {
    goldDisplay.innerText = Math.floor(gold);
    cpsDisplay.innerText = goldPerClick;
    gpsDisplay.innerText = autoGoldPerSecond;
    clickPriceDisplay.innerText = clickUpgradePrice;
    autoPriceDisplay.innerText = autoUpgradePrice;
   

    // เช็คว่าเงินพอซื้อไหม ถ้าไม่พอให้กดปุ่มไม่ได้
    clickUpgradeBtn.disabled = gold < clickUpgradePrice;
    autoUpgradeBtn.disabled = gold < autoUpgradePrice;

 toggleBtn.disabled = (autoGoldPerSecond === 0 && !isRunning);
}

// ระบบคลิกเอง (Manual Click)
clickBtn.addEventListener('click', () => {
    gold += goldPerClick;
    updateUI();
});

// ระบบซื้อการอัปเกรดคลิก
clickUpgradeBtn.addEventListener('click', () => {
    if (gold >= clickUpgradePrice) {
        gold -= clickUpgradePrice;
        goldPerClick += 1; // เพิ่มพลังการคลิก
        clickUpgradePrice = Math.round(clickUpgradePrice * 1.5); // ราคาแพงขึ้น
        updateUI();
    }
});

// ระบบซื้อ Auto Clicker
autoUpgradeBtn.addEventListener('click', () => {
    if (gold >= autoUpgradePrice) {
        gold -= autoUpgradePrice;
        autoGoldPerSecond += 1; // เพิ่มทองอัตโนมัติ
        autoUpgradePrice = Math.round(autoUpgradePrice * 1.5); // ราคาแพงขึ้น
        toggleBtn.innerText = "เริ่มออโต้คลิก";
        updateUI();
    }
});

// --- 4. ระบบ Loop (หัวใจของ Idle Game) ---
// ทำงานทุกๆ 1 วินาที (1000 มิลลิวินาที)


function toggleAutoClicker() {
    
     if (!isRunning && autoGoldPerSecond === 0) {
    toggleBtn.disabled = true;
    toggleBtn.innerText = "ต้องซื้อผู้ช่วยก่อน";
    return;
  }

    if (isRunning) {
    clearInterval(autoClickTimer);
    autoClickTimer = null;
    isRunning = false;
    document.getElementById('btn-toggle').innerText = "เริ่มออโต้คลิก";
     toggleBtn.disabled = (autoGoldPerSecond === 0);
     return;
} 
else {
    autoClickTimer = setInterval(() => {
    gold += autoGoldPerSecond;
    updateUI();
}, 1000);
isRunning = true;
document.getElementById('btn-toggle').innerText = "หยุดออโต้คลิก";
}
}