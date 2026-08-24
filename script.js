const cells = document.querySelectorAll(".cell");
const resetBtn = document.getElementById("resetBtn");
const winnerText = document.getElementById("winnerText");

let clickCount = 0;

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

const winningPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

function checkWinner(){

    for(let pattern of winningPatterns){

        const a = pattern[0];
        const b = pattern[1];
        const c = pattern[2];

        if(
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ){
            return pattern;
        }
    }

    return null;
}

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        if(cell.innerHTML !== ""){
            return;
        }

        clickCount++;

        const index = cell.dataset.index;

        if(clickCount % 2 !== 0){

            cell.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

            board[index] = "X";

        }else{

            cell.innerHTML =
            '<i class="fa-regular fa-circle"></i>';

            board[index] = "O";
        }

        const winner = checkWinner();

        if(winner){

            winnerText.textContent =
            board[winner[0]] + " wins!";

            winner.forEach(index => {
                cells[index].classList.add("winner");
            });
        }

    });

});

resetBtn.addEventListener("click", () => {

    cells.forEach(cell => {

        cell.innerHTML = "";

        cell.classList.remove("winner");

    });

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    winnerText.textContent = "";

    clickCount = 0;

});