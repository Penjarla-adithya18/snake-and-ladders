const board = document.getElementById('board');
const positionsDisplay = document.getElementById('positions');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const diceElement = document.getElementById('dice');

let numPlayers = parseInt(prompt("Enter the number of players (2-4):"));
if (isNaN(numPlayers) || numPlayers < 2 || numPlayers > 4) {
    alert("Invalid number of players. Defaulting to 2.");
    numPlayers = 2;
}

let playerPositions = Array(numPlayers).fill(1);
let currentPlayer = 0;

const snakesAndLadders = {
    16: 6, 47: 26, 49: 11, 62: 19, 64: 60,
    87: 24, 93: 73, 95: 75, 98: 78, // Snakes
    2: 38, 7: 14, 8: 31, 15: 26, 28: 84,
    36: 44, 51: 67, 71: 91, 78: 99 // Ladders
};
for (let i = 100; i > 0; i--) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.textContent = i;

    if (snakesAndLadders[i]) {
        cell.classList.add('snake');
    } else if (Object.values(snakesAndLadders).includes(i)) {
        cell.classList.add('ladder');
    }

    board.appendChild(cell);
}

function rollDice() {
    let rollAnimation;
    let rollIndex = 0;

    rollAnimation = setInterval(() => {
        rollIndex = (rollIndex % 6) + 1; 
        diceElement.textContent = rollIndex;
    }, 100); 

    setTimeout(() => {
        clearInterval(rollAnimation); 
        const diceRoll = Math.floor(Math.random() * 6) + 1;
        diceElement.textContent = diceRoll;

        playerPositions[currentPlayer] += diceRoll;
        if (playerPositions[currentPlayer] > 100) playerPositions[currentPlayer] = 100;

        if (snakesAndLadders[playerPositions[currentPlayer]]) {
            playerPositions[currentPlayer] = snakesAndLadders[playerPositions[currentPlayer]];
        }
        currentPlayer = (currentPlayer + 1) % numPlayers;

        updateBoard();
    }, 1000); 
}

function updateBoard() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => cell.innerHTML = cell.textContent);

    playerPositions.forEach((position, index) => {
        const playerCell = cells[100 - position];
        const playerMarker = document.createElement('div');
        playerMarker.classList.add('player');
        playerMarker.style.backgroundColor = ["red", "blue", "green", "yellow"][index];
        playerCell.appendChild(playerMarker);
    });

    positionsDisplay.innerHTML = "";
    playerPositions.forEach((pos, index) => {
        const li = document.createElement('li');
        li.textContent = `Player ${index + 1}: ${pos}`;
        positionsDisplay.appendChild(li);
    });

    currentPlayerDisplay.textContent = currentPlayer + 1;
}

updateBoard();
