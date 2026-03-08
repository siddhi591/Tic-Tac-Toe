let currplayer = "player1";
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#newgame");
let msg = document.querySelector("#msg");
let msgbox = document.querySelector(".msgbox");

//0 1 2
//3 4 5
//6 7 8

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    
];

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const resetGame = () => {
    currplayer = "player1";
    enableBoxes();
    msgbox.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(currplayer==="player1"){
            box.innerText = "x";
            currplayer="player2"
        }
        else{
            box.innerText = "o";
            currplayer="player1";
        }
        box.disabled = true;
        checkWinner();
    })
});

const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != "" ){
            if(pos1 == pos2 && pos1 == pos3){
                showWinner(pos1);
            }
        }
    }
};

const showWinner = (winner) => {
    msg.innerText = `congratulations! player ${winner} is the winner!`;
    msgbox.classList.remove("hide");
    for(let box of boxes){
        box.disabled = true;
    }
}

newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);