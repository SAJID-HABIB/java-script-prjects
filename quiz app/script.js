
const quiz = {
    questions: [
        {
            question: "What is the capital of France?",
            options: [
                 { TeText: "Madrid", isCorrect: false },
                { Text: "Berlin", isCorrect: false },
                {xt: "Paris", isCorrect: true },
                { Text: "Rome", isCorrect: false }
            ]
        },
        {
            question: "What is the capital of Germany?",
            options: [
                { Text: "Berlin", isCorrect: true },
                { Text: "Madrid", isCorrect: false },
                { Text: "Paris", isCorrect: false },
                { Text: "Rome", isCorrect: false }
            ]
        },
        {
            question: "What is the capital of Italy?",
            options: [
                { Text: "Berlin", isCorrect: false },
                { Text: "Madrid", isCorrect: false },
                { Text: "Paris", isCorrect: false },
                { Text: "Rome", isCorrect: true }
            ]
        }
    ]
}
    

let questionText = document.querySelector("#questionText");

let label1 = document.querySelector("#label1");
let label2 = document.querySelector("#label2");
let label3 = document.querySelector("#label3");
let label4 = document.querySelector("#label4");

// ***********************************************************

let option1 = document.querySelector("#option1")
let option2 = document.querySelector("#option2");
let option3 = document.querySelector("#option3");
let option4 = document.querySelector("#option4");

// question.textContent = currentQuestion.question;



let currentIndex = 0;

let submit = document.querySelector("#submit");
let result = document.querySelector("#result");
let score = 0;

let currentQuestion = quiz.questions[currentIndex];


// fouction for loard questions ....................


function loardQuestion () {
    resetOption();

    let currentQuestion = quiz.questions[currentIndex];
    questionText.textContent = currentQuestion.question;
    label1.textContent = currentQuestion.options[0].Text;
    label2.textContent = currentQuestion.options[1].Text;
    label3.textContent = currentQuestion.options[2].Text;
    label4.textContent = currentQuestion.options[3].Text;

    option1.value = currentQuestion.options[0].isCorrect;
    option2.value = currentQuestion.options[1].isCorrect;
    option3.value = currentQuestion.options[2].isCorrect;
    option4.value = currentQuestion.options[3].isCorrect;
}

// reset fuction 

function resetOption () {
    option1.checked = false;
    option2.checked = false;
    option3.checked = false;
    option4.checked = false;
    console.log(resetOption);
    
}

submit.addEventListener ("click",function () {
    let selectOption = document.querySelector("input[name='q1']:checked");

    if (!selectOption) {
        alert("please select the option!");
        return;
    }

    if (selectOption.value === "true") {
        score++; 
    }

    currentIndex++;

    if (currentIndex < quiz.questions.length) {
        loardQuestion();
    } else {
        alert("quaiz finished! your score : " + score + "/" + quiz.questions.length)
    }
});

result.addEventListener("click" , function () {
    alert("current score :" + score + "/" + quiz.questions.length)
});


loardQuestion();
