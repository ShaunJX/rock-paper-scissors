function getComputerChoice() {
    /*
        Goal:
        Randomly return 'rock', 'paper', 'scissors'

        Algorithm:
        Use Math.random that returns 0 <= r < 1
        r multiplied by 3 should be 0 <= 3r < 3
        3r floored so
            if 0 <= 3r < 1 gets 0
            if 1 <= 3r < 2 gets 1
            if 2 <= 3r < 3 gets 2
        switch (floored 3r)
            0: 'rock'
            1: 'paper'
            2: 'scissors'
    */
    let randomNumber = Math.floor(Math.random() * 3);
    switch (randomNumber) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
   }
}

function getHumanChoice() {
    /*
        Goal:
        Get input that is either 'rock', 'paper', or 'scissors' and return it

        Algorithm:
        CREATE a variable 'input'
        ASK user 'Rock, Paper, Scissors' and put input in 'input'
        CALL toLowerCase on 'input'
        IF 'input' is not 'rock' or 'paper' or 'scissors'
            RETURN null
        ELSE
            RETURN 'input'
        ENDIF
    */
    let input = prompt('Rock, Paper, Scissors').toLowerCase();
    if (input != 'rock' && input != 'paper' && input != 'scissors') {
        return null;
    }
    return input;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    /*
        Goal:
        if human wins, increment humanScore
        if computer wins, increment computerScore
        log who wins and what beats what (eg. 'Computer wins! Rock beats Scissors')

        Algorithm:
        IF humanChoice = computerChoice
            RETURN undefined
        ENDIF
        IF humanChoice = 'rock'
            IF computerChoice = 'paper'
                PRINT 'Computer wins! Paper beats Rock'
                INCREMENT computerScore
            ELSE IF computerChoice = 'scissors'
                PRINT 'Human wins! Rock beats Scissors'
                INCREMENT humanScore
            ENDIF
        ELSE IF humanChoice = 'paper'
            IF computerChoice = 'rock'
                PRINT 'Human wins! Paper beats Rock'
                INCREMENT humanScore
            ELSE IF computerChoice = 'scissors'
                PRINT 'Computer wins! Scissors beats Paper'
                INCREMENT computerScore
            ENDIF
        ELSE IF humanChoice = 'scissors'
            IF computerChoice = 'rock'
                PRINT 'Computer wins! Rock beats Scissors'
                INCREMENT computerScore
            ELSE IF computerChoice = 'paper;
                PRINT 'Human wins! Scissors beats Paper'
                INCREMENT humanScore
            ENDIF
        ENDIF
    */
    if (humanChoice === computerChoice) {
        // draw
        return undefined;
    }

    if (humanChoice == 'rock') {

        if (computerChoice == 'paper') {
            console.log('Computer wins! Paper beats Rock');
            computerScore++;

        } else if (computerChoice == 'scissors') {
            console.log('Human wins! Rock beats Scissors');
            humanScore++;
        }
    } else if (humanChoice == 'paper') {

        if (computerChoice == 'rock') {
            console.log('Human wins! Paper beats Rock');
            humanScore++;

        } else if (computerChoice == 'scissors') {
            console.log('Computer wins! Scissors beats Paper');
            computerScore++;
        }
    } else if (humanChoice == 'scissors') {

        if (computerChoice == 'rock') {
            console.log('Computer wins! Rock beats Scissors');
            computerScore++;

        } else if (computerChoice == 'paper') {
            console.log('Human wins! Scissors beats Paper')
            humanScore++;
        }
    }
}