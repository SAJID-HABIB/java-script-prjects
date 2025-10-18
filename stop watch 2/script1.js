let startBtn = document.querySelector("#start");
let diplay = document.getElementById("display");
let stopBtn = document.getElementById("stop");
let ResetBtn = document.getElementById("Reset");

let mlisec = 0;
let sec = 0;
let mint = 0;

let timerId = null;

startBtn.addEventListener("click",function() {
    if (timerId !== null) {
        clearInterval(timerId);
    }
    timerId = setInterval(startTime,10);
});


stopBtn.addEventListener("click",function() {
    clearInterval(timerId);
});

ResetBtn.addEventListener("click",function() {
    clearInterval(timerId);
    mlisec = sec = mint = 0;
    diplay.innerText =`00:00:00`;
    
});

function startTime () {
    mlisec++;
    if (mlisec == 100) {
        mlisec = 0;
        sec++;
        if (sec == 60) {
            sec = 0;
            mint++;
        } 
    }
    let mlisecString = mlisec < 10 ? `0${mlisec}`:mlisec;
    let secString = sec < 10 ? `0${sec}`:sec;
    let mintString = mint < 10 ? `0${mint}`:mint;
    diplay.textContent = `${mintString}:${secString}:${mlisec}`;
}