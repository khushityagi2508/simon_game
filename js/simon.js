let gameseq=[];
let userSeq=[];
let btns = ["yellow","purple","red","green"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
document.addEventListener("keypress",function(){
if(started == false){
    console.log("game is started");
    started = true;
    levelup();
}
});
function gameflash(btn) {
   btn.classList.add("flash");
   setTimeout(function () {
    btn.classList.remove("flash");

   }, 250);
}
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
     btn.classList.remove("userflash");
 
    }, 250);
 }
function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    //random btn choose
    let randidx = Math.floor(Math.random()*4);
    let randcolor = btns[randidx];
    let randbtn = document.querySelector(`.${randcolor}`);
   // console.log(randidx);
    //console.log(randcolor);
    //console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);
}
function checkans(idx) {
  // console.log("curr ,level :",level); 
  
  if(userSeq[idx] === gameseq[idx]){
    if(userSeq.length == gameseq.length){
        setTimeout(levelup,1000);
    }
   
  } else{
    h2.innerHTML = `Game Over!Your score was <b>${level}</b><br> Press any key to start.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function() {
    document.querySelector("body").style.backgroundColor = "white";

    },150);
    reset();

  }
}
function btnpress() {
   let btn = this;
   userflash(btn);
   usercolor = btn.getAttribute("id");
   userSeq.push(usercolor);
   checkans(userSeq.length-1);
}
let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns) {
    btn.addEventListener("click",btnpress);
}
function reset(){
    started = false;
    gameseq = [];
    userSeq = [];
    level = 0;
}



