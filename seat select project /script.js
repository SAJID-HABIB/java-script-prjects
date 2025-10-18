let allSeats = document.querySelector(".all-seats");


for (let i = 1; i <= 50; i++) {
    let randomInteger = Math.floor(Math.random() * 2);
    let bookedSeats = randomInteger === 1 ? "bookedSeats" : "no seats Avalible";

    allSeats.insertAdjacentHTML (
    "beforeend",
    `<input type = "checkbox" name = "ticked" class = "seat" id="seat${i}" ${bookedSeats === "bookedSeats" ? "disabled" : ""}>
     <label for="seat${i}" class="seat ${bookedSeats}"></label>`
    );
}

let count = 0;
let amount = 0;

let tickets = allSeats.querySelectorAll("input");
tickets.forEach((ticket) => {
    ticket.addEventListener("change", (e) => {
        // let amount = parseInt(document.querySelector(".amount").innerHTML);
        // let count = parseInt(document.querySelector(".count").innerHTML);
        // amount = Number (amount);
        // count = Number(count);
        if (ticket.checked) {
            count += 1;
            amount += 200;
        }else {
            count -= 1;
            amount -=200;
        }
        document.querySelector(".amount").innerHTML = (`the amout of the seats is ${amount}`);
        document.querySelector(".count").innerHTML = (`the count of the seats is ${count}`);
    });
});
