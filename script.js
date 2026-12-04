let boxBtn = document.querySelectorAll(".box-btn");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#newGame-btn");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");

let turn0 = true;
let count = 0;
let gameOver = false;

let winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () => {
    turn0 = true;
    count = 0;
    gameOver = false;
    enableBoxBtn();
    msgContainer.classList.add("hidden");
}

for(let box of boxBtn){
    box.addEventListener("click", () => {
        console.log("clicked");
        if(turn0 === true){
            box.innerText = "O";
            box.classList.add("bg-yellow-500");
            box.classList.remove("bg-purple-500");
            turn0 = false;
        }else{
            box.innerText = "X";
            box.classList.add("bg-purple-500");
            box.classList.remove("bg-yellow-500");
            turn0 = true;
        }
        count++;
        box.disabled = true;
        checkWinner();

        if(count === 9 && !gameOver){
            showDrawMatch();
            // count.disabled = true;
        }
    });
}

const disableBoxBtn = () => {
    for(let box of boxBtn){
        box.disabled = true;
    }
};
const enableBoxBtn = () => {
    for(let box of boxBtn){
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("bg-yellow-500");
        box.classList.remove("bg-purple-500");
    }
};

const showWinner = (pos1Val) => {
    // alert(msg.innerText = `Congratulations, Winner is ${winner}`);
    msg.innerText = `Congratulations, Winner is ${pos1Val}`;
    gameOver = true;
    msgContainer.classList.remove("hidden");
    disableBoxBtn();
}
const showDrawMatch = () =>{
    msg.innerText = `This Match is Draw`;
    msgContainer.classList.remove("hidden");
}

const checkWinner = () => {
        for(let pattern of winPattern){
           let pos1Val = boxBtn[pattern[0]].innerText;
           let pos2Val = boxBtn[pattern[1]].innerText;
           let pos3Val = boxBtn[pattern[2]].innerText;

           if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log(pos1Val, "winner");
                showWinner(pos1Val);
            }
           }
        };
    }

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);