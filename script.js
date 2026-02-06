const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const card = document.getElementById("card");
const title = document.getElementById("title");
const text = document.getElementById("text");
const photo = document.getElementById("photo");

const nameInput = document.getElementById("nameInput");
const msgInput = document.getElementById("msgInput");
const imgInput = document.getElementById("imgInput");
const applyBtn = document.getElementById("applyBtn");

const roses = document.getElementById("roses");
const hearts = document.getElementById("hearts");
const music = document.getElementById("music");

function typeText(msg) {
  text.innerHTML = "";
  let i = 0;
  const interval = setInterval(() => {
    text.innerHTML += msg[i];
    i++;
    if (i >= msg.length) clearInterval(interval);
  }, 40);
}

startBtn.onclick = () => {
  startScreen.style.display = "none";
  card.classList.remove("hide");
  typeText("This rose is for you 🌹");
  music.play().catch(()=>{});
  setInterval(makeRose, 500);
  setInterval(makeHeart, 700);
};

applyBtn.onclick = () => {
  if (nameInput.value) title.innerText = `🌹 For ${nameInput.value} 🌹`;
  if (msgInput.value) typeText(msgInput.value);
  if (imgInput.files[0]) {
    photo.src = URL.createObjectURL(imgInput.files[0]);
    photo.style.display = "block";
  }
};

function makeRose() {
  const r = document.createElement("div");
  r.innerText = "🌹";
  r.className = "rose";
  r.style.left = Math.random()*100 + "vw";
  r.style.top = "-20px";
  roses.appendChild(r);
  let y = 0;
  const fall = setInterval(()=>{
    y+=2; r.style.top = y+"px";
    if (y > innerHeight) { r.remove(); clearInterval(fall); }
  },16);
}

function makeHeart() {
  const h = document.createElement("div");
  h.innerText = "💖";
  h.className = "heart";
  h.style.left = Math.random()*100 + "vw";
  h.style.bottom = "0";
  hearts.appendChild(h);
  let y = 0;
  const rise = setInterval(()=>{
    y+=2; h.style.bottom = y+"px";
    if (y > innerHeight) { h.remove(); clearInterval(rise); }
  },16);
}
