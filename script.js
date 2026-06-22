const randomNum = Math.floor((Math.random() * 100) + 1); // Random Number between 1 to 100.
let usersGuessNum = Number(prompt('Think of a number')); // Converting to number
let attempts = 7;
console.log(randomNum)
while(attempts>0){
    alert('attempts: ' + attempts); // printing number of current attempt
    if(usersGuessNum === randomNum){
        break; // stop  if user guesses the correct number.
    } else if(usersGuessNum>randomNum){
        alert('Think Small...')
        setTimeout(() => {
            usersGuessNum = prompt('Think of a number between 1 to 100...')
        }, 2000);
    } else {
        console.log('Think Big...')
        setTimeout(() => {
            usersGuessNum = prompt('Think of a number between 1 to 100...')
        }, 2000);
    }
    attempts--;
}
console.log(attempts);
if(attempts > 0){
    alert('You WIN');
} else {
    alert('GAME OVER');
}