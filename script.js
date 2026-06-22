const randomNum = Math.floor((Math.random() * 100) + 1); // Random Number between 1 to 100.
alert(randomNum);
console.log('Random Number: ' + randomNum);
let attempts = 7;
let usersGuessNum;
while (attempts > 0){
    alert('attempts: ' + attempts); // printing number of current attempt
    usersGuessNum = Number(prompt('Think of a number')); // Converting to number
    if (usersGuessNum === randomNum) {
        break; // stop  if user guesses the correct number.
    } else if (usersGuessNum > randomNum) {
        alert('Think Small...');
        // usersGuessNum = Number(prompt('Think of a number between 1 to 100...'));
    } else {
        alert('Think Big...');
        // usersGuessNum = Number(prompt('Think of a number between 1 to 100...'));
    }
    attempts--;
}
console.log('attemtps: ' + attempts);
if (attempts > 0) {
    alert('You WIN');
} else {
    alert('GAME OVER');
}