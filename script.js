'use strict';

const RANDOM_NUMBER = Math.floor(Math.random() * 20) + 1;

const checkButton = document.querySelector('.check');
const inputElement = document.querySelector('.guess');
const messageElement = document.querySelector('.message');
const body = document.querySelector('body');

console.log(RANDOM_NUMBER);

function handleCheckButton() {
  const inputNumber = Number(inputElement.value);

  if (inputElement.value === '') {
    messageElement.textContent = 'Enter a valid number❗';
  } else {
    if (inputNumber > RANDOM_NUMBER) {
      messageElement.textContent = 'Too high📉';
    } else if (inputNumber < RANDOM_NUMBER) {
      messageElement.textContent = 'Too low📈';
    } else {
      messageElement.textContent = 'You chosed the right number👍';
      body.style.backgroundColor = '#60b347';
      checkButton.disabled = true;
    }
  }
}

checkButton.addEventListener('click', handleCheckButton);
