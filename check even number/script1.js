let number = document.getElementById("number");
let result = document.getElementById("result");
let check = document.querySelector(".check");

function checkNumber () {
    let num = parseInt(number.value);
    if (Number.isNaN(num)) {
        result.innerHTML = "please enter a valid integer";
    } else if (num % 2 == 0) {
         result.innerHTML = `${num} is a even number`;
    } else if (num % 2 == 1) {
        result.innerHTML = `${num} is a odd number `;
    }
}

check.addEventListener("click", function () {
    checkNumber();
});