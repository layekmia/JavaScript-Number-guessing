"use strict";

//All necesarray Element select
const body = document.querySelector('body');
let GameNumber = Math.trunc(Math.random() * 20) + 1;
const checkBtn = document.querySelector('.check');
const guess = document.querySelector('.guess');
const displaycorrect = document.querySelector('.number');
const message = document.querySelector('.message');
const score = document.querySelector('.score');
const highScoreNUm = document.querySelector('.highscorenum');

const restartBtn = document.querySelector('.again');
let gameScore = 20;
let highScore = 0;
// message display function;
const displaymsg = (msg)=>{
   message.textContent = msg
}
// check btn alblowed functoin
const disabaledBtn = ()=>{
   checkBtn.disabled = true;
   checkBtn.style.cursor= 'not-allowed'
}

// game functoinality
checkBtn.addEventListener('click', ()=>{
   const guesNum = Number(guess.value);
   if(!guesNum){
      displaymsg("⛔ No number");
   }else if(guesNum === GameNumber){
      displaymsg('🎉 correct Number');
      displaycorrect.textContent = GameNumber;
      body.classList.add('body-winnig-color')
      gameScore++;
      score.textContent = gameScore;
      guess.style.backgroundColor= 'transparent'
      disabaledBtn()
      if(gameScore > highScore){
         highScoreNUm.textContent = gameScore;
      }
   }else if(guesNum !== GameNumber){
      if(gameScore > 1){
         displaymsg(guesNum > GameNumber? "📈 Too high": '📉 Too low' )
         gameScore--;
         score.textContent = gameScore
      }else{
         displaymsg("You lost the game");
         score.textContent = 0;
         disabaledBtn()
      }
   }
   
})

restartBtn.addEventListener('click', ()=>{
   body.classList.remove('body-winnig-color');
   displaycorrect.textContent = '?';
   displaymsg("Start guessing....");
   gameScore= 20;
   score.textContent = gameScore;
   checkBtn.disabled = false;
   checkBtn.style.cursor= 'pointer';
   GameNumber = Math.trunc(Math.random() * 20) + 1;
   guess.value = '';
})
