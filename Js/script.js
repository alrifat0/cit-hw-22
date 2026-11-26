//Page one Name

let nameInput = document.getElementById('nameInput');
let startBtn = document.getElementById('startBtn');
let errorMsg = document.getElementById('errorMsg');
let startScreen = document.getElementById('startScreen');

//Page one Name

startBtn.addEventListener('click', () => {
  if (nameInput.value == '') {
    errorMsg.removeAttribute('hidden');
  } else {
    errorMsg.setAttribute('hidden', true);
    startScreen.style.display = 'none';
    playerOne.removeAttribute('block');
    playerOne.style.display = 'flex';
    playerOneTittle.innerText = nameInput.value;
  }
});

//Page one Number

let playerOne = document.getElementById('playerOne');
let playerOneTittle = document.getElementById('playerOneTittle');
let playerOneInput = document.getElementById('playerOneInput');
let playerOneBtn = document.getElementById('playerOneBtn');
let playerOneError = document.getElementById('playerOneError');

//Page one Number

playerOneBtn.addEventListener('click', () => {
  if (playerOneInput.value == '') {
    playerOneError.removeAttribute('hidden');
  } else {
    playerOneError.setAttribute('hidden', true);
    playerOne.style.display = 'none';
    playerTwoName.removeAttribute('hidden');
    playerTwoName.style.display = 'flex';
  }
});

//Page two Name

let playerTwoName = document.getElementById('playerTwoName');
let playerTwoNameInput = document.getElementById('playerTwoNameInput');
let playerTwoNameBtn = document.getElementById('playerTwoNameBtn');
let playerTwoNameError = document.getElementById('playerTwoNameError');

//Page two Name

playerTwoNameBtn.addEventListener('click', () => {
  if (playerTwoNameInput.value == '') {
    playerTwoNameError.removeAttribute('hidden');
  } else {
    playerTwoNameError.setAttribute('hidden', true);
    playerTwoName.style.display = 'none';
    playerTwo.removeAttribute('hidden');
    playerTwo.style.display = 'flex';
    playerTwoTittle.innerText = playerTwoNameInput.value;
  }
});

//Page two Number

let playerTwo = document.getElementById('playerTwo');
let playerTwoTittle = document.getElementById('playerTwoTittle');
let playerTwoInput = document.getElementById('playerTwoInput');
let playerTwoBtn = document.getElementById('playerTwoBtn');
let playerTwoError = document.getElementById('playerTwoError');

// Result

let gameOver = document.getElementById('gameOver');
let gameOverTittle = document.getElementById('gameOverTittle');

//Page two Number & Result

playerTwoBtn.addEventListener('click', () => {
  if (playerTwoInput.value == '') {
    playerTwoError.removeAttribute('hidden');
  }
   else {
    playerTwoError.setAttribute('hidden', true);
    playerTwo.style.display = 'none';
    gameOver.removeAttribute('hidden');
    gameOver.style.display = 'flex';
    if (playerOneInput.value == playerTwoInput.value) {
      gameOverTittle.innerText = `${playerTwoNameInput.value} is the winner `;
    } else {
      gameOverTittle.innerText = `${nameInput.value} is the winner `;
    }
  }
});

// End