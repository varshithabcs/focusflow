 // Background Images
const backgrounds = [
"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
"https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
"https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
];

let bg = 0;

function changeBg(){
document.body.style.backgroundImage =
`url('${backgrounds[bg]}?auto=format&fit=crop&w=1600&q=80')`;

bg = (bg + 1) % backgrounds.length;
}

changeBg();
setInterval(changeBg,5000);

// Clock
function updateClock(){
let now = new Date();
document.getElementById("clock").innerText =
now.toLocaleTimeString();
}
setInterval(updateClock,1000);
updateClock();

// Quotes
const quotes = [
"Push yourself, because no one else will do it for you.",
"Discipline beats motivation every day.",
"Success begins with consistency.",
"Stay focused. Great things take time.",
"Your future is created by what you do today.",
"Small progress is still progress."
];

function newQuote(){
let random = Math.floor(Math.random()*quotes.length);
document.getElementById("quote").innerText = quotes[random];
}

// Timer
let time = 1500;
let timer;

function startTimer(){
clearInterval(timer);

timer = setInterval(()=>{

let min = Math.floor(time/60);
let sec = time%60;

document.getElementById("timer").innerText =
`${min}:${sec<10?"0":""}${sec}`;

time--;

if(time<0){
clearInterval(timer);
alert("🔥 Session Completed!");
}

},1000);
}

function resetTimer(){
clearInterval(timer);
time = 1500;
document.getElementById("timer").innerText = "25:00";
}