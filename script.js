const randomNum = Math.floor((Math.random() * 100) + 1); // Random Number between 1 to 100.
// creating two variables totalAttempts to store number of chances user has, and current attempt to store number of attempts user has used.
let totalAttempts = 7;
let currentAttempt = 1;
let usersGuessNum;
alert('Welcome to NUMBER GUESSING GAME');
alert('In this game, a random number between 1 to 100 will be selected and you will get a chance to guess that number.');
alert('Think carefully because you have limited number of lives!');
alert('Total attempts: ' + totalAttempts);
while (totalAttempts > 0){
     // printing number of current attempt
    alert('Attempt: ' + currentAttempt);
    usersGuessNum = Number(prompt('Think a number between 1 to 100')); // Converting to number
    console.log('Attempt: ' + currentAttempt + ' Users Number: ' + usersGuessNum);
    if (usersGuessNum === randomNum) {
        break; // stop  if user guesses the correct number.
    } else if (!(totalAttempts === 1) && usersGuessNum > randomNum) {
        alert('Hint: Think Small...');
    } else if (!(totalAttempts === 1) && usersGuessNum < randomNum) {
        alert('Hint: Think Big...');
    }
    currentAttempt++;
    totalAttempts--;
}
if (totalAttempts > 0) {
    alert('You WIN');
    console.log('Finished in: ' + currentAttempt + ' Attempts');
} else {
    alert('GAME OVER');
}
alert('The Number was: ' + randomNum);