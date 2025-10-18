let guessNum = document.getElementById("guessNum");
let attemp = document.getElementById("attemp");
let rseult = document.getElementById("rseult");
  let winner = document.querySelector("#winner")

let attempCounet = 0;
guessNum.addEventListener("click", function () {
    
   let randomNum = Math.floor(Math.random() * 100) + 1; 

 rseult.textContent = `Your guess is: ${guessNum.value}  random number : ${randomNum}`;
    attempCounet++;
    attemp.textContent = `number of the atttemp is : ${attempCounet}`;

    if (guessNum == randomNum) {
        winner.textContent = `you win the game`
    } else {
        winner.textContent = `you loss the game `;
    }    
    
});

