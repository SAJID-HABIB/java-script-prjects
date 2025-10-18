let running = false;
let startTime = 0;
let stopTime = 0;
let elapsed = 0;
let timerId = null;



const display = document.getElementById("display");

function now () {
    return performance.now();
}

function format (ms) {
    let total = Math.floor(ms);
    let centisecond = Math.floor((total%1000)/10);
    let second = Math.floor((total/1000)%60);
    let minute = Math.floor(total/60000)%60;
    let hours = Math.floor(total/3600000);


function pad(n, z = 2) {
    return String(n).padStart(z,"0")
}

return `${pad(hours)} : ${pad(minute)}: ${pad(second)}.${pad(centisecond)}`;

}

function render () {
    let current = running ? (now() - startTime) + elapsed : elapsed;
    display.textContent = format(current);
}


document.querySelector("#start").addEventListener("click",function() {
    if (!running) {
        running = true;
        startTime = now();
        timerId = setInterval(render,50);

    }
});
document.querySelector("#stop").addEventListener("click",function() {
    if (running) {
        elapsed += now()- startTime;
        running = false;
        clearInterval(timerId);
        render();
    }
})

document.querySelector("#Reset").addEventListener("click",function() {
    clearInterval(timerId);
    running = false;
    elapsed = 0;
    startTime = 0;
    render();
});


