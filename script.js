'use strict';


// console.log(document.querySelector('.message').textContent);
// document.querySelector('.message').textContent = "Correct Number!"

// document.querySelector('.number').textContent = 13;
// document.querySelector('.score').textContent = 10;

// document.querySelector('.guess').value = 55;
// console.log(document.querySelector('.guess').value )



//// GAME LOGIC //// 

// variables //
let secretNumber = null;
let numberOfClicks = 0;
let difficulty = null;

let scores = {
  easy: 10,
  intermediate: 10,
  hard: 10
}

let highScores = {
  easy: 0,
  intermediate: 0,
  hard: 0
}

let difficultySelected = false;
let gameOver = false; 

// Difficulty Menu variables //
const overlayBlur = document.querySelector('.overlay');
const difficultyMenuBtn = document.querySelector('.difficultyMenuBtn');
const difficultyMenu = document.querySelector('.startGame');
const closeMenu = document.querySelector('.x-mark');



// Difficulty Logic variables //
const betweenRange = document.querySelector('.between');
const easyMode = document.querySelector('.d1');
const intermediateMode = document.querySelector('.d2');
const hardMode = document.querySelector('.d3');



  // Difficulty Menu //
difficultyMenuBtn.addEventListener('click', function () {
  if (!gameOver) {
    overlayBlur.classList.remove('hidden');
    difficultyMenu.classList.remove('hidden');
  } else {
    alert('Please press Again! to retry...');
  }
});

closeMenu.addEventListener('click', function () {
  overlayBlur.classList.add('hidden');
  difficultyMenu.classList.add('hidden');
});

// Difficulty Logic //
easyMode.addEventListener('click', function () {
  difficulty = 'easy';
  secretNumber = Math.trunc(Math.random()*20) + 1;
  scores['easy'] = 10;
  difficultySelected = true;
  highScoreElement.textContent = highScores['easy'];
  overlayBlur.classList.add('hidden');
  difficultyMenu.classList.add('hidden');
  betweenRange.textContent = `(Between 1 and 20)`;
  betweenRange.style.color = '#409836';
  console.log(difficulty);
  console.log(secretNumber);
});

intermediateMode.addEventListener('click', function () {
  difficulty = 'intermediate';
  secretNumber = Math.trunc(Math.random()*50) + 1;
  scores['intermediate'] = 10;
  difficultySelected = true;
  highScoreElement.textContent = highScores['intermediate'];
  overlayBlur.classList.add('hidden');
  difficultyMenu.classList.add('hidden');
  betweenRange.textContent = `(Between 1 and 50)`;
  betweenRange.style.color = '#cbbf3e';
  console.log(difficulty);
  console.log(secretNumber);
});

hardMode.addEventListener('click', function () {
  difficulty = 'hard';
  secretNumber = Math.trunc(Math.random()*100) + 1;
  scores['hard'] = 10;
  difficultySelected = true; 
  highScoreElement.textContent = highScores['hard'];
  overlayBlur.classList.add('hidden');
  difficultyMenu.classList.add('hidden');
  betweenRange.textContent = `(Between 1 and 100)`;
  betweenRange.style.color = '#bc322f';
  console.log(difficulty);
  console.log(secretNumber);
});





const resetButton = document.querySelector('.again');
const highScoreElement = document.querySelector('.highscore');



// game logic functions // 
function resetGame () { // reset game 
  gameOver = false;
  numberOfClicks = 0;
  document.querySelector('.number').textContent = '?';
  document.querySelector('body').style.backgroundColor ='#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('.guess').value = '';
  document.querySelector('h1').textContent = 'Guess My Number!'
  betweenRange.textContent = 'Please select difficulty'
  if (difficulty === 'easy') {
    secretNumber = Math.trunc(Math.random()*20) + 1
    scores['easy'] = 10;
    betweenRange.textContent = `(Between 1 and 20)`;
    betweenRange.style.color = '#409836';
    document.querySelector('.score').textContent = scores['easy'];
    highScoreElement.textContent = highScores['easy']
  } else if (difficulty === 'intermediate') {
    secretNumber = Math.trunc(Math.random()*50) + 1
    scores['intermediate'] = 10;
    betweenRange.textContent = `(Between 1 and 50)`;
    betweenRange.style.color = '#cbbf3e';
    document.querySelector('.score').textContent = scores['intermediate'];
    highScoreElement.textContent = highScores['intermediate'];
  } else if (difficulty === 'hard') {
    secretNumber = Math.trunc(Math.random()*100) + 1
    scores['hard'] = 10;
    betweenRange.textContent = `(Between 1 and 100)`;
    betweenRange.style.color = '#bc322f';
    document.querySelector('.score').textContent = scores['hard'];
    highScoreElement.textContent = highScores['hard'];
  }
  console.log("Game Reset!");
}

function youWin () { // win game 
  gameOver = true;
  document.querySelector('.message').textContent = '✅ Correct Number!';
  document.querySelector('.number').style.width = '30rem';
  document.querySelector('.number').textContent = secretNumber;
  document.querySelector('h1').textContent = 'You Win!'
  document.querySelector('body').style.backgroundColor ='#60b347';
  betweenRange.textContent = '';
  
  let currentScore;

  if (difficulty === 'easy') {currentScore = scores['easy']};
  if (difficulty === 'intermediate') {currentScore = scores['intermediate']};
  if (difficulty === 'hard') {currentScore = scores['hard']};

  if (currentScore > highScores[difficulty]) {
    highScores[difficulty] = currentScore;
    highScoreElement.textContent = highScores[difficulty];
  }
}

function youLose () { // lose game
  gameOver = true;
  document.querySelector('.message').textContent = 'Try again...';
  document.querySelector('.score').textContent = 0;
  document.querySelector('.number').textContent = secretNumber;
  document.querySelector('h1').textContent = 'Game Over!'
  document.querySelector('body').style.backgroundColor ='#b34760';
  betweenRange.textContent = '';
  
  let currentScore;

  if (difficulty === 'easy') {currentScore = scores['easy']};
  if (difficulty === 'intermediate') {currentScore = scores['intermediate']};
  if (difficulty === 'hard') {currentScore = scores['hard']};

  if (currentScore > highScores[difficulty]) {
    highScores[difficulty] = currentScore;
    highScoreElement.textContent = highScores[difficulty];
  }
}


// reset game event
resetButton.addEventListener('click', resetGame);


// check button function 
document.querySelector('.check').addEventListener ('click', function () {
  if (difficultySelected) {
    numberOfClicks++;
    const guess = Number(document.querySelector('.guess').value )
    console.log(`You guessed ${guess}, ${typeof guess}`);
  
    if (!guess) {
      if (numberOfClicks === 1) {
        document.querySelector('.message').textContent = '⛔️ No Number!';
      } else if (numberOfClicks === 2) {
        document.querySelector('.message').textContent = 'Guess a number please...';
      } else if (numberOfClicks === 3) {
        document.querySelector('.message').textContent = 'You must guess a number...';
      } else if (numberOfClicks > 3) {
        document.querySelector('.message').textContent = 'You suck at this game...';
        document.querySelector('body').style.backgroundColor ='#b34760'
        document.querySelector('.score').textContent = 0;
        document.querySelector('h1').textContent = 'You Suck...'
      }
      // When player wins 
    } else if (guess === secretNumber) {
      youWin();
  
      // When guess is too high
    }  else if (guess > secretNumber) {
        if (scores[difficulty] > 1) {
          document.querySelector('.message').textContent = '📈 Too High!';
          scores[difficulty]--;
          document.querySelector('.score').textContent = scores[difficulty];
        } else {
          youLose();
        }
        // When guess is too low
    }  else if (guess < secretNumber) {
        if (scores[difficulty] > 1) {
          document.querySelector('.message').textContent = '📈 Too Low!';
          scores[difficulty]--;
          document.querySelector('.score').textContent = scores[difficulty];
        } else {
          youLose();
        }
    }

  } else {
    alert('Please select a difficulty...')
  }
});



