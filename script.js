
let coins = 1000;
let selectedSide = "";
let gameRunning = false;
let history = [];

function choose(side) {
  if (gameRunning) return;

  selectedSide = side;

  const names = {
    dragon: "Dragon selected 🐉",
    tiger: "Tiger selected 🐅",
    tie: "Tie selected ⚔️"
  };

  document.getElementById("message").textContent =
    names[side];
}

function startGame() {
  if (gameRunning) return;

  if (!selectedSide) {
    document.getElementById("message").textContent =
      "Please select Dragon, Tiger or Tie!";
    return;
  }

  gameRunning = true;

  const timer = document.getElementById("timer");
  const dragonCard = document.getElementById("dragonCard");
  const tigerCard = document.getElementById("tigerCard");

  dragonCard.textContent = "?";
  tigerCard.textContent = "?";

  let seconds = 3;
  timer.textContent = seconds;

  const countdown = setInterval(() => {
    seconds--;
    timer.textContent = seconds;

    if (seconds <= 0) {
      clearInterval(countdown);
      openCards();
    }
  }, 1000);
}

function openCards() {
  const dragon = Math.floor(Math.random() * 13) + 1;
  const tiger = Math.floor(Math.random() * 13) + 1;

  document.getElementById("dragonCard").textContent =
    dragon;

  document.getElementById("tigerCard").textContent =
    tiger;

  let result;

  if (dragon > tiger) {
    result = "dragon";
  } else if (tiger > dragon) {
    result = "tiger";
  } else {
    result = "tie";
  }

  if (selectedSide === result) {
    coins += 100;
    document.getElementById("message").textContent =
      "Congratulations! You got 100 virtual points!";
  } else {
    document.getElementById("message").textContent =
      "Round over! Result: " + result.toUpperCase();
  }

  document.getElementById("coins").textContent = coins;

  history.unshift(result.toUpperCase());
  history = history.slice(0, 10);

  document.getElementById("history").textContent =
    history.join("  |  ");

  document.getElementById("timer").textContent = "Finished";

  selectedSide = "";
  gameRunning = false;
}

