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