const cardsArray = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H',
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'
];

const gameBoard = document.querySelector('.game-board');
const restartBtn = document.querySelector('.restart-btn');
const status = document.querySelector('.status');

let flippedCards = [];
let matchedPairs = 0;

function createBoard() {
  // Shuffle cards and generate the game board
  let shuffledCards = shuffle(cardsArray);
  shuffledCards.forEach(card => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    cardElement.dataset.value = card;
    cardElement.addEventListener('click', flipCard);
    gameBoard.appendChild(cardElement);
  });
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function flipCard() {
  if (flippedCards.length === 2 || this.classList.contains('flipped')) return;
  
  this.classList.add('flipped');
  this.textContent = this.dataset.value;
  flippedCards.push(this);
  
  if (flippedCards.length === 2) {
    checkForMatch();
  }
}

function checkForMatch() {
  const [firstCard, secondCard] = flippedCards;
  
  if (firstCard.dataset.value === secondCard.dataset.value) {
    matchedPairs++;
    flippedCards = [];
    if (matchedPairs === cardsArray.length / 2) {
      status.textContent = 'You Win!';
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      flippedCards = [];
    }, 1000);
  }
}

function restartGame() {
  gameBoard.innerHTML = '';
  matchedPairs = 0;
  status.textContent = 'Memory Game';
  createBoard();
}

restartBtn.addEventListener('click', restartGame);

createBoard();
