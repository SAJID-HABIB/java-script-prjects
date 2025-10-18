const blub = document.querySelector("#blub");
const onBtn = document.querySelector("#on");
const offBtn = document.querySelector("#off");

//onBtn button fuction

onBtn.addEventListener("click", function () {
    console.log("on button i clicked");
    
    blub.src = "https://www.w3schools.com/js/pic_bulbon.gif";
}); 

offBtn.addEventListener("click", function () {
    console.log("off button is click");
    
    blub.src = "https://www.w3schools.com/js/pic_bulboff.gif";
});