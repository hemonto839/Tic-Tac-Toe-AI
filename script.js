
const cells = document.querySelectorAll(".cell");
const statusMsg = document.querySelector("#statusMsg");
const restartBtn = document.querySelector("#restartBtn");
const winLine = document.querySelector("#winLine");

const winCondition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

let option = ["", "", "", "", "", "", "", "", ""];

const players = {
    ai: "X",
    human: "O"
};

const playerNames = {
    X: "AI",
    O: "Human"
};

let currentPlayer;
let isRunning = false;

initializeGame();

function initializeGame(){
    isRunning = true;
    currentPlayer = Math.random() < 0.5 ? players.ai : players.human;
    // currentPlayer = human;
    statusMsg.textContent = `${playerNames[currentPlayer]}'s Turn (${currentPlayer})`;

    if(currentPlayer === players.ai){    
        setTimeout(() => {
            botMove();
            checkWinner();

            if(isRunning){
                changePlayer(); // ai to human
            }
        }, 1000);
    }
    cells.forEach(cell => cell.addEventListener("click", cellClicked));
    restartBtn.addEventListener("click", restartGame);
}

function cellClicked(){
    const cellIndex = this.getAttribute("indexContainer");

    if(option[cellIndex] != "" || !isRunning || currentPlayer === players.ai){
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();

    if(isRunning){
        changePlayer(); // human to ai

        setTimeout(() => {
            botMove();
            checkWinner();

            if(isRunning){
                changePlayer(); // ai to human
            }
        }, 1000);
    }
}

function updateCell(cell, index){
    option[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer(){
    currentPlayer = (currentPlayer == players.human) ? players.ai : players.human;
    statusMsg.textContent = `${playerNames[currentPlayer]}'s Turn (${currentPlayer})`;
}

function checkWinner(){

    let roundWin = false;

    for(i = 0; i < winCondition.length; i++){
        const condition = winCondition[i];

        const cellA = option[condition[0]];
        const cellB = option[condition[1]];
        const cellC = option[condition[2]];

        if(cellA == "" || cellB == "" || cellC == ""){
            continue;
        }

        if(cellA === cellB && cellB == cellC){
            roundWin = true;
            drawLine(condition);
            break;
        }

    }

    if(roundWin == true){
        statusMsg.textContent = `${playerNames[currentPlayer]} Wins the match !! (${currentPlayer})`;
        isRunning = false;
    }
    else if(!option.includes("")){
        statusMsg.textContent = `Match is Draw !`;
        isRunning = false;
    }
}

function checkBoardWinner(board){

    for(i = 0; i < winCondition.length; i++){
        const condition = winCondition[i];

        const cellA = board[condition[0]];
        const cellB = board[condition[1]];
        const cellC = board[condition[2]];

        if(cellA == "" || cellB == "" || cellC == ""){
            continue;
        }

        if(cellA === cellB && cellB == cellC){
            return cellA;
        }

    }

    if(!board.includes("")){
        return "draw";
    }

    return null;
}

function restartGame(){
    option = ["", "", "", "", "", "", "", "", ""];
    initializeGame();

    cells.forEach(cell =>{
        cell.textContent = "";
    });

    winLine.style.display = "none";   
}

function drawLine(condition){
    winLine.style.display = "block";
    winLine.style.width = "100%";

    if(condition[0] === 0 && condition[1] === 1 && condition[2] === 2){
        winLine.style.top = "16.66%";
        winLine.style.left = "0";
        winLine.style.transform = "translateY(-50%) rotate(0deg)";
    }

    else if(condition[0] === 3 && condition[1] === 4 && condition[2] === 5){
        winLine.style.top = "50%";
        winLine.style.left = "0";
        winLine.style.transform = "translateY(-50%) rotate(0deg)";
    }

    else if(condition[0] === 6 && condition[1] === 7 && condition[2] === 8){
        winLine.style.top = "83.33%";
        winLine.style.left = "0";
        winLine.style.transform = "translateY(-50%) rotate(0deg)";
    }

    else if(condition[0] === 0 && condition[1] === 3 && condition[2] === 6){
        winLine.style.top = "50%";
        winLine.style.left = "16.66%";
        winLine.style.transform = "translate(-50%, -50%) rotate(90deg)";
    }

    else if(condition[0] === 1 && condition[1] === 4 && condition[2] === 7){
        winLine.style.top = "50%";
        winLine.style.left = "50%";
        winLine.style.transform = "translate(-50%, -50%) rotate(90deg)";
    }

    else if(condition[0] === 2 && condition[1] === 5 && condition[2] === 8){
        winLine.style.top = "50%";
        winLine.style.left = "83.33%";
        winLine.style.transform = "translate(-50%, -50%) rotate(90deg)";
    }

    else if(condition[0] === 0 && condition[1] === 4 && condition[2] === 8){
        winLine.style.top = "50%";
        winLine.style.left = "50%";
        winLine.style.width = "140%";
        winLine.style.transform = "translate(-50%, -50%) rotate(45deg)";
    }

    else if(condition[0] === 2 && condition[1] === 4 && condition[2] === 6){
        winLine.style.top = "50%";
        winLine.style.left = "50%";
        winLine.style.width = "140%";
        winLine.style.transform = "translate(-50%, -50%) rotate(-45deg)";
    }
}

/*
  AI Integration ( Min Max Algorithm )
 -------------------------------------
*/

function minimax(board, isMaximizing){

    // 1. base case
    let result = checkBoardWinner(board);

    if(result != null){
        if(result === players.ai) return 1;
        if(result === players.human) return -1;
        if(result === "draw") return 0;
    }

    // 2. Ai turn
    if(isMaximizing){
        let bestScore = -Infinity;

        for(let i = 0; i<board.length; i++){
            if(board[i] === ""){
                board[i] = players.ai; // try this
                
                let score = minimax(board, false); // recursion (false for human)
                board[i] = ""; // again fix the change
                bestScore = Math.max(score, bestScore);

            }
        }

        return bestScore;

    }else{
        let bestScore = Infinity;

        for(let i=0; i< board.length; i++){
            
            if(board[i] === ""){
                board[i] = players.human;
                
                let score = minimax(board, true);
                board[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }

        return bestScore;

    }

}

function botMove(){
    let bestScore = -Infinity;
    let bestMove;

    for(let i=0; i<option.length; i++){
        if(option[i] === ""){
            option[i] = players.ai;

            let score = minimax(option, false);
            option[i] = "";

            if(score > bestScore){
                bestScore = score;
                bestMove = i;
            }
        }
    }

    option[bestMove] = players.ai;
    cells[bestMove].textContent = players.ai;
}