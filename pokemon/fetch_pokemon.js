// ดึงปุ่มและอินพุตมาใส่ในตัวแปร ในรูปแบบ DOM element
const fetchBtn = document.getElementById("findPoke");
const clearBtn = document.getElementById("clear");
const inputPoke = document.getElementById("pokename");

// เลือกพื้นที่ทั้งหมดที่จะแสดงการ์ดโปเกมอน (3 ช่อง) ใส่ในตัวแปรแบบ NodeList
const cards = document.querySelectorAll("#container-pokemon .pokemon-card");

// สร้างตัวแปร slotIndex เป็นตัวบ่งชี้ว่าครั้งนี้จะเติมการ์ดใบที่เท่าไร (0,1,2)
let slotIndex = 0;

/* แก้ใช้  .remove() แทน .textContent = ""; */
function clearAllCards() {
  cards.forEach((card) => {
    card.style.display = "none";
    card.querySelector(".pokemon-id").remove();
    card.querySelector(".pokemon-name").remove();
    card.querySelector(".pokemon-image").remove();
  });
  slotIndex = 0;          // กลับไปเริ่มเติมใบที่ 1 ใหม่
  inputPoke.value = "";   // (เลือกได้) ล้าง input
  inputPoke.focus();      // (เลือกได้) โฟกัสกลับไปที่ input
}

// กด Clear
clearBtn.addEventListener("click", clearAllCards);

/* เพิ่ม event listener ให้กับปุ่ม findPoke  ซึ่งเก็บค่าไว้ในตัวแปร fetchBtn 
เมื่อคลิกจะทำ event ที่จะดึงข้อมูลโปเกมอนจาก API โดยใช้ค่าจาก inputPoke 
เป็นชื่อหรือไอดีของโปเกมอนที่ต้องการค้นหา
• inputPoke.value เป็นการดึงค่าที่ผู้ใช้พิมพ์ในช่อง input มาใช้งาน เป็น string ที
• trim() เป็นการตัดช่องว่างที่อยู่ข้างหน้าหรือข้างหลังออกไป
• toLowerCase() เป็นการแปลงตัวอักษรทั้งหมดให้เป็นตัวพิมพ์เล็ก เพื่อให้การค้นหามีความยืดหยุ่นมากขึ้น
*/
fetchBtn.addEventListener("click", () => {
  const nameOrId = inputPoke.value.trim().toLowerCase();
inputPoke.value = "";
inputPoke.focus();
  /*ถ้า nameOrId เป็นค่าว่าง (เช่น ผู้ใช้ไม่ได้พิมพ์อะไรเลย) 
  ให้หยุดการทำงานของฟังก์ชันนี้ทันที โดยไม่ต้องไปเรียก API 
  เพราะจะไม่มีข้อมูลที่จะค้นหา
  */

  if (!nameOrId) return;


/*ใช้ฟังก์ชัน fetch เพื่อดึงข้อมูลจาก API ของโปเกมอน โดย URL จะประกอบด้วยชื่อหรือไอดีที่ผู้ใช้ป้อนเข้ามา
• ถ้าการตอบกลับจาก API ไม่ใช่สถานะที่ดี (เช่น 404 หรือ 500) จะโยนข้อผิดพลาด "Pokemon not found" เพื่อให้ไปจับใน catch block
        if (!response.ok) 
        !response.ok เป็นการตรวจสอบว่าการตอบกลับจากเซิร์ฟเวอร์มีสถานะที่ดีหรือไม่ (เช่น 200 OK) ถ้าไม่ดีจะโยนข้อผิดพลาด throw new Error("Pokemon not found") 

        return response.json() 
        ถ้าการตอบกลับดี จะทำการแปลงข้อมูลที่ได้จาก API เป็นรูปแบบ JSON เพื่อให้สามารถนำไปใช้งานต่อได้
*/

  fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`)
    .then((response) => {
      if (!response.ok) throw new Error("Pokemon not found");
      return response.json();
    })

/* 
const card = cards[slotIndex];
ถ้าการดึงข้อมูลสำเร็จ จะนำข้อมูลที่ได้มาแสดงในการ์ดโปเกมอน โดยใช้ slotIndex เพื่อกำหนดว่าจะแสดงในช่องไหน (0, 1, หรือ 2) และหลังจากแสดงแล้วจะขยับไปช่องถัดไป

const idEl = card.querySelector(".pokemon-id");
คือการเลือกองค์ประกอบที่มีคลาส .pokemon-id ภายในการ์ดที่กำหนดไว้ในตัวแปร card เพื่อใช้ในการแสดงไอดีของโปเกมอน

const nameEl = card.querySelector(".pokemon-name");
คือการเลือกองค์ประกอบที่มีคลาส .pokemon-name ภายในการ์ดที่กำหนดไว้ในตัวแปร card เพื่อใช้ในการแสดงชื่อของโปเกมอน

const imgWrap = card.querySelector(".pokemon-image");
คือการเลือกองค์ประกอบที่มีคลาส .pokemon-image ภายในการ์ดที่กำหนดไว้ในตัวแปร card เพื่อใช้ในการแสดงรูปภาพของโปเกมอน
*/
    .then((data) => {
      const card = cards[slotIndex];
/* 
กำหนดให้ card มีการเก็บค่า ID หรือ Class ของ Div เป็นจำนวน Line ซึ่งมี 4 line และตรงส่วนนี้จะเป็นตัวกำหนดว่า
เมื่อได้ข้อมูลมาแล้วจะเอาข้อมูลไปแสดงในส่วนไหนของการ์ดโปเกมอน โดยใช้ slotIndex 
เพื่อเลือกการ์ดที่ต้องการแสดงข้อมูล ได้ 4 ตัวละครในแต่ละการ์ดจะมีส่วนที่แสดง ID, ชื่อ และรูปภาพของโปเกมอน ซึ่งจะถูกอัพเดตด้วยข้อมูลที่ได้จาก API
*/

      const idEl = card.querySelector(".pokemon-id");
      const nameEl = card.querySelector(".pokemon-name");
      const imgWrap = card.querySelector(".pokemon-image");

/*  
นำค่าที่เลือก เช่น .pokemon-id, .pokemon-name, และ .pokemon-image มาเป็นกล่องแสดงข้อมูลในแต่ละ card
        .pokemon-id จะถูกอัพเดตด้วย ID ของโปเกมอนที่ได้จาก API โดยแสดงในรูปแบบ #ID เช่น #25 สำหรับ Pikachu
        .pokemon-name จะถูกอัพเดตด้วยชื่อของโปเกมอนที่ได้จาก API
        .pokemon-image จะถูกอัพเดตด้วยรูปภาพของโปเกมอนที่ได้จาก API โดยการสร้างองค์ประกอบ img ใหม่และตั้งค่า src เป็น URL ของรูปภาพที่ได้จาก API  
*/

/*  
ตรงส่วนนี้ เป็นการนำค่า data.id, data.name, และ data.sprites.front_default ที่ได้จาก API มาแสดงในส่วนต่างๆ ของการ์ดโปเกมอน
data.id คือ ID ของโปเกมอนที่ได้จาก API
data.name คือชื่อของโปเกมอนที่ได้จาก API
data.sprites.front_default คือ URL ของรูปภาพโปเกมอนที่ได้จาก API ซึ่งจะถูกนำมาแสดงในส่วน .pokemon-image ของการ์ดโปเกมอน
*/
      idEl.textContent = `ID : ${data.id}`;
      nameEl.textContent = `Monster Name : ${data.name}`;

      imgWrap.innerHTML = ""; // ล้างรูปเดิมก่อน
      const img = document.createElement("img");
      img.src = data.sprites.front_default;
      img.alt = data.name;
      imgWrap.appendChild(img);

       card.style.display = "block";

      // ขยับไปช่องถัดไป (วน 0->1->2->0)
      slotIndex = (slotIndex + 1) % cards.length;
    })
    .catch(() => {
      /*  
      const card = cards[slotIndex];
      card.querySelector(".pokemon-id").textContent = "";
      card.querySelector(".pokemon-name").textContent = "Not found";
      card.querySelector(".pokemon-image").innerHTML = "";

      slotIndex = (slotIndex + 1) % cards.length;
      */
    });
});