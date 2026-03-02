// const cells = document.querySelectorAll('.cell');
// const statusText = document.getElementById('status');
// const restartButton = document.getElementById('restart');

// let board = ["","","","","","","","",""];
// let currentPlayer = 'X';
// let isGameActive = true;

// const winningConditions = [
//     [0,1,2],
//     [3,4,5],
//     [6,7,8],
//     [0,3,6],
//     [1,4,7],
//     [2,5,8],
//     [0,4,8],
//     [2,4,6]
// ]

// function handleCellCheck(event) {
//     const index = event.target.dataset.index;
//     if(board[index !== '' || !isGameActive]) {
//         return;
//     }
//     board[index]=currentPlayer;
//     event.target.textContent = currentPlayer;
//     checkResult();
// }

// function checkResult() {
//     let roundwin = false;
//     for(let condition of winningConditions) {
//         const [a,b,c] = condition;
//         if(board[a] && board[b] === board[a] && board[a] === board[c]) {
//         roundwin = true;
//         break
//         }
//     }
//     if(roundwin) {
//         statusText.textContent = `Player ${currentPlayer} wins`;
//         isGameActive = false;
//         return;
//     }
//     if(!board.includes('')) {
//         statusText.textContent = 'Draw';
//         isGameActive = false;
//         return;
//     }
//     currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//     statusText.textContent = `Player ${currentPlayer}'s Turn`;
// }

// function restartGame () {
//     board = ["","","","","","","","",""];
//     isGameActive = true;
//     currentPlayer = 'X';
//     statusText.textContent = "Player X's Turn";
//     cells.forEach(cell => cell.textContent = '');
// }

// cells.forEach(cell => cell.addEventListener('click', handleCellCheck));
// restartButton.addEventListener('click', restartGame);

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

const winningConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];


function handleCellClick(event) {
  const index = event.target.dataset.index;

  if (board[index] !== "" || !isGameActive) return;

  console.log(board);
  console.log(index)

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;

  checkResult();
}


function checkResult() {
  let roundWon = false;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    alert(`Player ${currentPlayer} wins!`)
    isGameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "Draw!";
    isGameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}


function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  isGameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X's turn";

  cells.forEach(cell => cell.textContent = "");
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);