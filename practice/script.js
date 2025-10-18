const API_KEY = "1be8080ff386d0924647880c61b6cf27";

const form = document.querySelector("form");
const serch = document.querySelector("#serch");
const weather = document.querySelector(".weather");


const collectWeatehr = async (nameOfcity) => {
    const link = `https://api.openweathermap.org/data/2.5/weather?q=${nameOfcity}&appid=${API_KEY}&units=metric`;
    const answer = await fetch(link);
    const retu = await answer.json();
    //show data fuction call here 
    displayData(retu);
}

const displayData = (retu) => {
    if (retu.cod == "404") {
        weather.innerHTML = `<div>
        <h2>city is not found </h2>
        </div>`;
    }
    weather.innerHTML = `<h2>${retu.main.temp} °C</h2>
    <h4>${retu.weather[0].main}</h4>`
}

form.addEventListener("submit", function (event) {
    collectWeatehr(serch.value);
    event.preventDefault();
})