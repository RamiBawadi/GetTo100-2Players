"use strict";

const rollBtn = document.querySelector(".btn--roll");
const holdBtn = document.querySelector(".btn--hold");
const newGameBtn = document.querySelector(".btn--new");

const p1ScoreText = document.querySelector("#score--0");
const p1CurentText = document.querySelector("#current--0");

const p2ScoreText = document.querySelector("#score--1");
const p2CurentText = document.querySelector("#current--1");

const p1 = document.querySelector(".player--0");
const p2 = document.querySelector(".player--1");

const diceImage = document.querySelector(".dice");

//seting up

let p1ScoreValue = 0;
let p1CurentValue = 0;

let p2ScoreValue = 0;
let p2CurentValue = 0;

let activePlayer = 0;

let gameFinished = false;

changePlayerScoreValue(0, p1ScoreValue);
changePlayerScoreValue(1, p2ScoreValue);

changePlayerCurentValue(0, p1CurentValue);
changePlayerCurentValue(1, p2CurentValue);

playerRollDice();

//clicks-setup

rollBtn.addEventListener("click", rollBtnClicked);
holdBtn.addEventListener("click", holdBtnClicked);
newGameBtn.addEventListener("click", newGameBtnClick);

//clicks
function rollBtnClicked() {
  if (gameFinished) return;

  let rnb = playerRollDice();
  if (rnb === 1) {
    changePlayerCurentValue(activePlayer, 0);
    switchActivePlayer();
  } else {
    changePlayerCurentValue(
      activePlayer,
      getPlayerCurentValue(activePlayer) + rnb
    );
  }
}

function holdBtnClicked() {
  if (gameFinished) return;

  changePlayerScoreValue(
    activePlayer,
    getPlayerCurentValue(activePlayer) + getPlayerScoreValue(activePlayer)
  );
  changePlayerCurentValue(activePlayer, 0);

  if (getPlayerScoreValue(activePlayer) >= 100) {
    winCondition();
  } else {
    switchActivePlayer();
  }
}

function newGameBtnClick() {
  p1ScoreValue = 0;
  p1CurentValue = 0;

  p2ScoreValue = 0;
  p2CurentValue = 0;

  gameFinished = false;

  changePlayerScoreValue(0, p1ScoreValue);
  changePlayerScoreValue(1, p2ScoreValue);

  changePlayerCurentValue(0, p1CurentValue);
  changePlayerCurentValue(1, p2CurentValue);

  p1.classList.remove("player--winner");
  p2.classList.remove("player--winner");

  if (activePlayer == 1) {
    switchActivePlayer();
  }

  playerRollDice();
}

//helper

function playerRollDice() {
  let randomNumber = Math.trunc(Math.random() * 6) + 1; //between 1 - 6
  changeDiceValue(randomNumber);
  return randomNumber;
}

function changePlayerScoreText(playerNb, newScore) {
  if (playerNb === 0) {
    p1ScoreText.textContent = newScore;
  } else {
    p2ScoreText.textContent = newScore;
  }
}

function changePlayerCurentText(playerNb, newScore) {
  if (playerNb === 0) {
    p1CurentText.textContent = newScore;
  } else {
    p2CurentText.textContent = newScore;
  }
}

function changePlayerScoreValue(playerNb, newScore) {
  if (playerNb === 0) {
    p1ScoreValue = newScore;
  } else {
    p2ScoreValue = newScore;
  }

  changePlayerScoreText(playerNb, newScore);
}

function changePlayerCurentValue(playerNb, newScore) {
  if (playerNb === 0) {
    p1CurentValue = newScore;
  } else {
    p2CurentValue = newScore;
  }
  changePlayerCurentText(playerNb, newScore);
}

function getPlayerScoreValue(playerNb, newScore) {
  if (playerNb === 0) {
    return p1ScoreValue;
  } else {
    return p2ScoreValue;
  }
}

function getPlayerCurentValue(playerNb, newScore) {
  if (playerNb === 0) {
    return p1CurentValue;
  } else {
    return p2CurentValue;
  }
}

function changeDiceValue(number) {
  if (number > 6 || number < 1) console.error(`Dice number ${number}! Fix`);

  diceImage.src = `dice-${number}.png`;
}

function switchActivePlayer() {
  if (activePlayer === 0) {
    activePlayer = 1;
    p1.classList.remove("player--active");
    p2.classList.add("player--active");
  } else {
    activePlayer = 0;
    p2.classList.remove("player--active");
    p1.classList.add("player--active");
  }
}

function winCondition() {
  gameFinished = true;

  if (activePlayer === 0) {
    p1.classList.add("player--winner");
  } else {
    p2.classList.add("player--winner");
  }
}
