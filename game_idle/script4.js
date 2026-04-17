//////////////////////////////////////////////////////////////////////////////
////////////// 2.  เริ่ม : ส่วนของ Element และประกาศตัวแปร ///////////////////
//////////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {

///// •  Ent : เปิด/ปิดหน้าจอเกม •  /////
 /* Element : ดึง Element เปิดปิดส่วนการแสดงหน้าจอของเกม */
  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const startBtn = document.getElementById("start-btn");


///// •  Ent : การทำเวลาปัจจุบัน •  /////
 /* Element : ดึง Element ส่วนเวลามาใช้งาน และประกาศตัวแปร */
 const currentTimeEl = document.getElementById("current-time");
  let clockId = null;

///// •  Ent : การ Random สภาพอากาศ •  /////
/* Element : ดึง Element ส่วนสภาพอากาศมาใช้งาน และประกาศตัวแปรประเภท List */
const weatherEl = document.getElementById("event-status");

const weatherList = [
    "ปกติ",
    "แดดดี",
    "ฝนตก",
    "พายุ",
    "หมอกลง",
    "รุ้งกินน้ำ",
  ];

  const weatherSoundMap = {
  "ปกติ": "./sound/normal.mp3",
  "แดดดี": "./sound/sunny.mp3",
  "ฝนตก": "./sound/rain.mp3",
  "พายุ": "./sound/storm.mp3",
  "หมอกลง": "./sound/fog.mp3",
  "รุ้งกินน้ำ": "./sound/rainbow.mp3",
};
  let currentWeatherAudio = null;

  let weatherId = null;
  let weatherEffect = 1; 
  let isStorm = false;

 ///// •  Ent : การทำ Auto ผลผลิต •  /////
  /* Element : ดึง Element ส่วนสภาพอากาศมาใช้งาน และประกาศตัวแปรประเภท List */
const yieldEl  = document.getElementById("yield"); 
let yieldAmount = 0;
let yieldAutoId= null;


//////////////////////////////////////////////////////////////////////////////
////////////// จบ : ส่วนของ Element และประกาศตัวแปร ///////////////////
//////////////////////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////////////////////
////////////// 3.  เริ่ม : ส่วนของฟังชั่นต่างๆ /////////////////////////////////
//////////////////////////////////////////////////////////////////////////////


///// • เริ่ม FN : เวลา •  /////
 /* ฟังชัน pad2 : แปลงตัวเลขเป็นสติง และเพิ่ม 0 ให้ครบ 2 หลัก */
  function pad2(n) {
    return String(n).padStart(2, "0");
  }

 /* ฟังชัน renderCurrentTime : Date() เรียกเวลาปัจจุบัน และแสดงผลในรูปแบบ HH:MM:SS */
  function renderCurrentTime() {
    const now = new Date();
    currentTimeEl.textContent = `${pad2(now.getHours())}:${pad2(
      now.getMinutes()
    )}:${pad2(now.getSeconds())}`;
  }

  /* ฟังชัน startClock : เริ่มนาฬิกา โดยเรียก renderCurrentTime ทุกๆ 1 วินาที */
  function startClock() {
    if (clockId) return;         
    renderCurrentTime();         
    clockId = setInterval(renderCurrentTime, 1000);
  }
///// • จบ FN : เวลา •  /////

 ///// • FN : สภาพอากาศ • /////
  function getWeatherEffect(weather) {
    switch (weather) {
      case "ปกติ":
        return 1; // +1
      case "แดดดี":
        return 2; // +2
      case "ฝนตก":
        return 0; // +0
      case "หมอกลง":
        return 0; // +0
      case "รุ้งกินน้ำ":
        return 2; // +2
      case "พายุ":
        return 0; // พายุจะ "หยุดผลิต" โดย isStorm (ไม่เพิ่มไม่ลบ)
      default:
        return 1;
    }
  }

  function randomWeather() {
    const randomIndex = Math.floor(Math.random() * weatherList.length);
    const weather = weatherList[randomIndex];

    // ตั้งโหมดพายุ
    isStorm = weather === "พายุ";

    // ตั้งผลกระทบต่อผลผลิต/วินาที
    weatherEffect = getWeatherEffect(weather);

    // แสดงผล
    weatherEl.textContent = isStorm
      ? `สภาพอากาศ: ${weather} (หยุดผลผลิต)`
      : `สภาพอากาศ: ${weather}`;

    // เล่นเสียงสภาพอากาศ
    playWeatherSound(weather);
  }

  function startWeather() {
    if (weatherId) return;
    randomWeather(); // สุ่มทันที 1 ครั้ง
    weatherId = setInterval(randomWeather, 10000); // สุ่มทุก 10 วินาที
  }

  ///// • FN : Auto ผลผลิต • /////
  function renderYield() {
    yieldEl.textContent = yieldAmount;
  }

  function startAutoYield() {
    if (yieldAutoId) return;

    renderYield(); // แสดงทันที

    yieldAutoId = setInterval(() => {
      if (isStorm) return;          // ✅ พายุ: ไม่เพิ่ม ไม่ลบ (หยุดผลิต)
      yieldAmount += weatherEffect; // ✅ เพิ่มตามสภาพอากาศ
      renderYield();
    }, 1000);
  }

///// • จบ FN : Auto ผลผลิต •  /////

///// • เริ่ม FN : เสียงสภาพอากาศ •  /////
function playWeatherSound(weather) {
  const src = weatherSoundMap[weather];
  if (!src) return;

  // หยุดเสียงเก่า
  if (currentWeatherAudio) {
    currentWeatherAudio.pause();
    currentWeatherAudio.currentTime = 0;
  }

  // เล่นเสียงใหม่
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = 0.5; // ปรับความดังได้ 0.0 - 1.0
  currentWeatherAudio = audio;

  // หมายเหตุ: บราวเซอร์จะยอมเล่นเสียงหลัง user interaction (คุณกดเริ่มเกมแล้ว = ผ่าน)
  audio.play().catch((err) => {
    console.warn("Auto-play blocked or audio error:", err);
  });
}
///// • จบ FN : เสียงสภาพอากาศ •  /////


//////////////////////////////////////////////////////////////////////////////
////////////// 3.  จบ  : ส่วนของฟังชั่นต่างๆ /////////////////////////////////
//////////////////////////////////////////////////////////////////////////////


/////////////////////////////////////////////////////
////////////// 1.  เริ่ม Call : ต่างๆ  ///////////////////
////////////////////////////////////////////////////

  // ตั้งค่าเริ่มต้นทุกครั้งที่ refresh
  startScreen.classList.remove("is-hidden");
  gameScreen.classList.add("is-hidden");

  startBtn.addEventListener("click", () => {
    startScreen.classList.add("is-hidden");
    gameScreen.classList.remove("is-hidden");

 /// • Call FN : เวลา •  /////  
  startClock();

/// • Call FN : สภาพอากาศ •  /////  
  startWeather();

/// • Call FN : Auto ผลผลิต •  /////  
  startAutoYield();

  });
});
/////////////////////////////////////////////////////
////////////// • จบ Call : ต่างๆ  ///////////////////
////////////////////////////////////////////////////
