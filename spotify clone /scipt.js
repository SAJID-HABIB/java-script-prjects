console.log("welcome to the sporify");

let songIndex = 0;
let audioElement = new Audio("3.mp3");
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let  mastersongName = document.getElementById("mastersongName");
let songItem = Array.from(document.getElementsByClassName("songItem"));
 

let songs = [
    {songName : "Dil e omeed tora ha ",filePath : "1.mp3",coverPath :"cover1.png"},
        {songName : "ja tujy maff kya dill ",filePath : "2.mp3",coverPath :"cover2.png"},
            {songName : "Sayar OST ",filePath : "3.mp3",coverPath :"cover3.png"},
                {songName : "changa bla hasda si ",filePath : "4.mp3",coverPath :"cover4.png"},
                    {songName : "holi holi hasil maqam",filePath : "5.mp3",coverPath :"cover5.png"},
                    {songName : "jayo ga kasy bta dy",filePath : "6.mp3",coverPath :"cover6.png"},
                    {songName : "mery akhon k drya ka",filePath : "7.mp3",coverPath :"cover7.png"},
                    {songName : "prizad OST",filePath : "8.mp3",coverPath :"cover8.png"},
                    {songName : "ha to hi mery manzil",filePath : "9.mp3",coverPath :"cover9.png"},
                    {songName : "to pass ha mery",filePath : "9.mp3",coverPath :"cover10.png"},
                    {songName : "tere bin OST",filePath : "10.mp3",coverPath :"cover11.png"},
                    

]

songItem.forEach((element, i) => {
    // console.log(element,[i]);
    
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByTagName("span")[0].innerText = songs[i].songName;
});

// audioElement.play();


//handle play and pause click 

masterPlay.addEventListener("click",() =>{
    if (audioElement.paused || audioElement.currentTime <=0) {
        audioElement.play();
        masterPlay.classList.remove("fa-circle-play");
        masterPlay.classList.add("fa-circle-pause");
        gif.style.opacity = 1;
    }else {
        audioElement.pause();
        masterPlay.classList.remove("fa-circle-pause" );
        masterPlay.classList.add("fa-circle-play");
        gif.style.opacity = 0;

    }
});

// listen to play 

audioElement.addEventListener("timeupdate",() => {
    // console.log("time update ");
    // seak bAR update 
    
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
    // console.log(progress);
    myProgressBar.value = progress; 
});

myProgressBar.addEventListener("change",() =>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
});

const makeAllPlays = ( ) =>{

   Array.from(document.getElementsByClassName("songItemplay")).forEach((element) => {
    element.classList.remove("fa-circle-pause");
    element.classList.add("fa-circle-play");
    });
};

 Array.from(document.getElementsByClassName("songItemplay")).forEach((element) => {
    element.addEventListener("click",(event)=>{
        makeAllPlays();
          songIndex = parseInt(event.target.getAttribute("data-index"));
          mastersongName.innerText = songs[songIndex].songName;


            // makeAllPlays();
        console.log(event.target);
        event.target.classList.remove("fa-circle-play");
        event.target.classList.add("fa-circle-pause");
        audioElement.src = `${songIndex+1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
         gif.style.opacity = 1;
        masterPlay.classList.remove("fa-circle-play")
        masterPlay.classList.add("fa-circle-pause")
    });
 });

 document.getElementById("next").addEventListener("click",() =>{
    if (songIndex >= 9) {
        songIndex = 0;
    }else {
        songIndex += 1;
    }
    audioElement.src = `${songIndex+1}.mp3`;
    mastersongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove("fa-circle-play")
        masterPlay.classList.add("fa-circle-pause")
 });

  document.getElementById("previous").addEventListener("click",() =>{
    if (songIndex <= 0) {
        songIndex = 0;
    }else {
        songIndex -= 1;
    }
    audioElement.src = `${songIndex+1}.mp3`;
    mastersongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove("fa-circle-play")
        masterPlay.classList.add("fa-circle-pause")
 });