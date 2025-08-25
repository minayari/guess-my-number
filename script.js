'use strict';

const RANDOM_NUMBER = Math.floor(Math.random() * 20) + 1;

const checkButton = document.querySelector('.check');
const inputElement = document.querySelector('.guess');
const messageElement = document.querySelector('.message');
const body = document.querySelector('body');
const againButton = document.querySelector('.again');
const scoreElement = document.querySelector('.score');
const highScoreElement = document.querySelector('.highscore');

let isWinner = JSON.parse(localStorage.getItem('isWinner'));
let latestNumber = JSON.parse(localStorage.getItem('latestNumber'));
let score = Number(scoreElement.innerText);
let highScore = localStorage.getItem('highScore')
  ? Number(localStorage.getItem('highScore'))
  : 0;

console.log('random number', RANDOM_NUMBER);

if (isWinner === true) {
  handleWinning();
} else {
  handleLosing();
}

function handleCheckButton() {
  handleScore();
  const inputNumber = Number(inputElement.value);

  if (inputElement.value === '') {
    messageElement.textContent = 'Enter a valid number❗';
  } else if (inputNumber > 20) {
    messageElement.textContent = 'Choose between 1 and 20🤔';
  } else {
    if (inputNumber > RANDOM_NUMBER) {
      messageElement.textContent = 'Too high📉';
    } else if (inputNumber < RANDOM_NUMBER) {
      messageElement.textContent = 'Too low📈';
    } else {
      latestNumber = inputNumber;
      localStorage.setItem('latestNumber', JSON.stringify(latestNumber));
      if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
      }
      handleWinning();
    }
  }
}

function handleWinning() {
  messageElement.textContent = 'You chosed the right number👍';
  body.style.backgroundColor = '#60b347';
  checkButton.disabled = true;
  isWinner = true;
  localStorage.setItem('isWinner', JSON.stringify(isWinner));
  inputElement.value = latestNumber;
  scoreElement.innerText = JSON.parse(localStorage.getItem('score'));
  highScoreElement.innerText =
    JSON.parse(localStorage.getItem('highScore')) || 0;
}

function handleLosing() {
  body.style.backgroundColor = '#222';
  latestNumber = '';
  localStorage.setItem('latestNumber', JSON.stringify(latestNumber));
  inputElement.value = '';
  messageElement.textContent = 'Start guessing... ';
  highScoreElement.innerText =
    JSON.parse(localStorage.getItem('highScore')) || 0;
}

function handleScore() {
  if (!isWinner && inputElement.value.trim() !== '') {
    score--;
    scoreElement.innerText = score;
    localStorage.setItem('score', JSON.stringify(score));
  } else {
    scoreElement.innerText = '20';
  }
}

function handleAgian() {
  isWinner = false;
  localStorage.setItem('isWinner', JSON.stringify(isWinner));
  score = '';
  localStorage.setItem('score', score);
  scoreElement.innerText = 20;
  location.reload();
}



checkButton.addEventListener('click', handleCheckButton);
againButton.addEventListener('click', () => {
  handleAgian();
  handleLosing();
});
