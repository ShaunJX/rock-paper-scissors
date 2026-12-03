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




function playGame() {
    /*
        Goal:
        Play 5 rounds. Whoever has the highest score wins the game. If both scores are equal, declare a draw.

        Algorithm:
        CREATE variables, 'humanScore' and 'computerScore'
        SET 'humanScore' and 'computerScore' to 0
        CREATE 'playRound' function
        CREATE constant, 'rounds'
        SET 'rounds' to 5
        CREATE variable, 'currentRound'
        SET 'currentRound' to 1
        CREATE variable 'keepGoing'
        SET 'keepGoing' to True
        WHILE 'keepGoing' is True
            CALL 'getHumanChoice' function
            CALL 'getComputerChoice' function
            CALL 'playRound' function with results from 'getHumanChoice' and 'getComputerChoice'
            INCREMENT 'currentRound'
            IF 'currentRound' is greater than 'rounds'
                SET 'keepGoing' to False
            ENDIF
        ENDWHILE

        IF 'humanScore' is greater than 'computerScore'
            PRINT 'Human wins with 'humanScore'! Congratulations!'
        ELSE IF 'computerScore' is greater than 'humanScore'
            PRINT 'Computer wins with 'computerScore'! Better luck next time!'
        ELSE
            PRINT 'It's a draw!'
    */
    let humanScore = 0;
    let computerScore = 0; 

    function playRound(humanChoice, computerChoice) {
    /*
        Goal:
        if human wins, increment humanScore
        if computer wins, increment computerScore
        log who wins and what beats what (eg. 'Computer wins! Rock beats Scissors')
        if draw, log it

        Algorithm:
        IF humanChoice = computerChoice
            PRINT 'It's a draw!'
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
        console.log('It\'s a draw!');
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

    const rounds = 5;
    let currentRound = 1;
    let keepGoing = true;

    while (keepGoing) {
        playRound(getHumanChoice(), getComputerChoice());
        currentRound++;
        if (currentRound > rounds) {
            keepGoing = false;
        }
    }

    if (humanScore > computerScore) {
        console.log(`Human wins with ${humanScore}! Congratulations!`);
    } else if (computerScore > humanScore) {
        console.log(`Computer wins with ${computerScore}! Better luck next time!`);
    } else {
        console.log('It\'s a draw!');
    }

}

playGame()