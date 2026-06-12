
let rock1 = document.querySelector(".rock");
let paper1 = document.querySelector(".paper");
let scissor1 = document.querySelector(".scissor");
let button1 = document.querySelector(".btn");
let score1 = document.querySelector(".score");
let score = JSON.parse(localStorage.getItem("score"));
let result1 = document.querySelector(".result");
let display1 = document.querySelector(".display");
let auto1=document.querySelector(".auto")
if (score === null) {
  score = {
    wins: 0,
    losses: 0,
    tie: 0,
  };
}

function updateScore() {
  score1.innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.tie}`;
 
}

function pickComputerMove() {
  const randomNumber = Math.random();

  if (randomNumber < 1 / 3) {
    return "rock";
  } else if (randomNumber < 2 / 3) {
    return "paper";
  } else {
    return "scissor";
  }
}

function getMoveImage(move) {
  if (move === "rock") {
    return "rock-emoji.png";
  } else if (move === "paper") {
    return "paper-emoji.png";
  } else {
    return "scissors-emoji.png";
  }
}

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = "";

  if (playerMove === computerMove) {
    result = "Tie";
  } else if (
    (playerMove === "rock" && computerMove === "scissor") ||
    (playerMove === "paper" && computerMove === "rock") ||
    (playerMove === "scissor" && computerMove === "paper")
  ) {
    result = "You Win";
  } else {
    result = "You Lose";
  }

  if (result === "You Win") {
    score.wins = score.wins + 1;
  } else if (result === "You Lose") {
    score.losses = score.losses + 1;
  } else {
    score.tie = score.tie + 1;
  }
   result1.innerHTML = `${result}`;
   display1.innerHTML = `
    You
    <img src="${getMoveImage(playerMove)}" class="move">
    <img src="${getMoveImage(computerMove)}" class="move">
    Computer
   `;
  localStorage.setItem("score", JSON.stringify(score));
  updateScore();
}

rock1.onclick = function () {
  playGame("rock");
};

paper1.onclick = function () {
  playGame("paper");
};

scissor1.onclick = function () {
  playGame("scissor");
};

button1.onclick = function () {
 score.wins = 0;
 score.losses = 0;
 score.tie = 0;
display1.innerHTML=`
    You
    <img src="rock-emoji.png"class="move">
     <img src="rock-emoji.png"class="move"> 
    Computer
   `;
    result1.innerHTML = `Choose your move`;
  localStorage.removeItem("score");
  updateScore();
};

updateScore();


auto1.onclick = () => {
  autoplay()
}
let isautoplaying = false;
let intervalid;

function autoplay() {
  if (!isautoplaying) {
    intervalid = setInterval(function () {
      let playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);

    isautoplaying = true;
  } else {
    clearInterval(intervalid);
    isautoplaying = false;
  }
}
auto1.onclick = () => {
  if(auto1.innerHTML==='Auto play') {
    auto1.innerHTML='Stop auto play'
  }
  else{
    auto1.innerHTML='Auto play'
  }
   autoplay();
}

document.body.addEventListener('keydown',(event) => {
  if (event.key ==='r') {
    playGame("rock")
  }
  else if (event.key ==='p') {
    playGame("paper")
  }
  else if (event.key === 's') {
    playGame("scissor")
  }
});
