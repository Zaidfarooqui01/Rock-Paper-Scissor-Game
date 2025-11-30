let userScore = 0;
let computerScore = 0;

// get DOM elements
const choices = document.querySelectorAll('.choice');
const printMsg = document.getElementById('print-msg');
const uScore = document.querySelector("#user-score");
const cScore = document.querySelector("#comp-score");

// function to generate computer choice
const computerChoice =() =>{
    let options = ['rock', 'paper', 'scissors'];
    // generate random number between 0 to 2
    let randomIndex = Math.floor(Math.random()*3);
    return options[randomIndex];
}

// function to update the score and display the winner message
const showWinner = (userWins) => {
    if (userWins) {
        userScore++;
        uScore.innerText = userScore;
        printMsg.innerText = "You win this round!";
        printMsg.style.backgroundColor = "green";
        
    } else {
        computerScore++;
        cScore.innerText = computerScore;
        printMsg.innerText = "Computer wins this round!";
        printMsg.style.backgroundColor = "red";
      
    }
};

// main game function
const playGame = (userChoice) => {
    console.log(`User chose: ${userChoice}`);
    const compChoice = computerChoice();
    console.log(`Computer chose: ${compChoice}`);

    if (userChoice === compChoice) {
        printMsg.innerText = "It's a tie!";
        printMsg.style.backgroundColor = "gray";
    } else {
        let userWins = true;
        // scissors , paper
        if (userChoice === 'rock'){
            userWins = compChoice === 'scissors'? false : true;
        }
        else if (userChoice === 'paper'){
            // rock , scissors
            userWins = compChoice === 'rock'? false : true;
        }if (userChoice === 'scissors'){
            // paper , rock
            userWins = compChoice === 'paper'? false : true;
        }
        showWinner(userWins);
    }

};
// add event listeners to the choices
choices.forEach((choice) => {
    choice.addEventListener('click',()=>{
        const userChoice = choice.getAttribute('id');
        // call the main game function with user choice
        playGame(userChoice);
    });
});

// discription: This is a simple Rock-Paper-Scissors game implementation in JavaScript. The user can select rock, paper, or scissors by clicking on the respective buttons. The computer randomly selects its choice, and the game determines the winner of each round, updating the scores accordingly. The results are displayed on the webpage.