'use strict';

const RANDOM_NUMBER = Math.floor(Math.random() * 20) + 1;
let isWinner = JSON.parse(localStorage.getItem('isWinner'));
let latestNumber = JSON.parse(localStorage.getItem('latestNumber'));

const checkButton = document.querySelector('.check');
const inputElement = document.querySelector('.guess');
const messageElement = document.querySelector('.message');
const body = document.querySelector('body');
const againButton = document.querySelector('.again');

console.log(RANDOM_NUMBER);

if (isWinner === true) {
  handleWinning();
} else {
  handleLosing();
}

function handleCheckButton() {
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
}

function handleLosing() {
  body.style.backgroundColor = '#222';
  latestNumber = '';
  localStorage.setItem('latestNumber', JSON.stringify(latestNumber));
  inputElement.value = '';
}

checkButton.addEventListener('click', handleCheckButton);
againButton.addEventListener('click', () => {
  isWinner = false;
  localStorage.setItem('isWinner', JSON.stringify(isWinner));
  handleLosing();
});
