let you = document.querySelector("#you");
let computer = document.querySelector("#computer");


let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissors = document.querySelector("#scissors");

let computerRock = document.querySelector("#computerRock");
let computerPaper = document.querySelector("#computerPaper");
let computerScissors = document.querySelector("#computerScissors");

let message = document.querySelector("#message");

let youScore = Number(you.innerText);
let computerScore = Number(computer.innerText);

let drawColor = "#3B3A3A";
let winColor = "#00941B";
let loseColor = "#c90321";


const computerMove = () => {
    computerRock.classList.remove("activeChoice");
    computerPaper.classList.remove("activeChoice");
    computerScissors.classList.remove("activeChoice");
    return Math.ceil(Math.random() * 3);
};

rock.addEventListener('click',()=>{
    let computerChoice = computerMove();
    console.log(computerChoice);
    if(computerChoice==1){
        // Draw
        message.innerText = "Draw";
        message.style.backgroundColor = drawColor;
        computerRock.classList.add("activeChoice");
    }
    else if (computerChoice==2){
        // Computer Won
        computer.innerText = ++computerScore;
        message.innerText = "You Lost! Paper beats Rock";
        message.style.backgroundColor = loseColor;
        computerPaper.classList.add("activeChoice");
    }
    else{
        // You Won
        you.innerText = ++youScore;
        message.innerText = "You Won! Rock beasts Scissors";
        message.style.backgroundColor = winColor;
        computerScissors.classList.add("activeChoice");
    }
});

paper.addEventListener('click',()=>{
    let computerChoice = computerMove();
    console.log(computerChoice);
    if(computerChoice==1){
        // You Won
        you.innerText = ++youScore;
        message.innerText = "You Won! Paper beats Rock";
        message.style.backgroundColor = winColor;
        computerRock.classList.add("activeChoice");
    }
    else if (computerChoice==2){
        // Draw
        message.innerText = "Draw";
        message.style.backgroundColor = drawColor;
        computerPaper.classList.add("activeChoice");
    }
    else{
        // Computer Won
        computer.innerText = ++computerScore;
        message.innerText = "You Lost! Scissors beats Paper";
        message.style.backgroundColor = loseColor;
        computerScissors.classList.add("activeChoice");
    }
});

scissors.addEventListener('click',()=>{
    let computerChoice = computerMove();
    console.log(computerChoice);
    if(computerChoice==1){
        // Computer Won
        computer.innerText = ++computerScore;
        message.innerText = "You Lost! Rock beats Scissors";
        message.style.backgroundColor = loseColor;
        computerRock.classList.add("activeChoice");
    }
    else if (computerChoice==2){
        // You Won
        you.innerText = ++youScore;
        message.innerText = "You Won! Scissors beats Paper";
        message.style.backgroundColor = winColor;
        computerPaper.classList.add("activeChoice");
    }
    else{
        // Draw
        message.innerText = "Draw";
        message.style.backgroundColor = drawColor;
        computerScissors.classList.add("activeChoice");
    }
});