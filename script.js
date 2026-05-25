const questions = [

    {

        question: "What does HTML stand for?",

        answers: [

            "Hyper Text Markup Language",

            "Home Tool Markup Language",

            "Hyperlinks and Text Markup Language",

            "High Text Machine Language"

        ],

        correct: "Hyper Text Markup Language"

    },

    {

        question: "Which language is used for styling websites?",

        answers: ["HTML", "Python", "CSS", "Java"],

        correct: "CSS"

    },

    {

        question: "Which language makes websites interactive?",

        answers: ["CSS", "JavaScript", "SQL", "C++"],

        correct: "JavaScript"

    },

    {

        question: "Which tag is used for images in HTML?",

        answers: ["<image>", "<img>", "<picture>", "<src>"],

        correct: "<img>"

    },

    {

        question: "Which company developed JavaScript?",

        answers: ["Google", "Microsoft", "Netscape", "Apple"],

        correct: "Netscape"

    },

    {

        question: "Which CSS property changes text color?",

        answers: ["background", "font-size", "color", "text-style"],

        correct: "color"

    },

    {

        question: "Inside which tag do we write JavaScript?",

        answers: ["<javascript>", "<script>", "<js>", "<code>"],

        correct: "<script>"

    },

    {

        question: "Which HTML tag creates a button?",

        answers: ["<btn>", "<button>", "<click>", "<input>"],

        correct: "<button>"

    },

    {

        question: "Which symbol is used for comments in JavaScript?",

        answers: ["//", "<!-- -->", "**", "##"],

        correct: "//"

    },

    {

        question: "Which method is used to select an element by id?",

        answers: [

            "querySelectorAll()",

            "getElementById()",

            "getElements()",

            "selectElement()"

        ],

        correct: "getElementById()"

    }

];

let currentQuestion = 0;

let score = 0;

const questionElement = document.getElementById("question");

const answersElement = document.getElementById("answers");

const nextBtn = document.getElementById("nextBtn");

const scoreElement = document.getElementById("score");

nextBtn.style.display = "none";

function showQuestion() {

    answersElement.innerHTML = "";

    nextBtn.style.display = "none";

    let q = questions[currentQuestion];

    questionElement.innerText =

        (currentQuestion + 1) + ". " + q.question;

    q.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerText = answer;

        button.classList.add("answer-btn");

        button.onclick = () => selectAnswer(button, answer);

        answersElement.appendChild(button);

    });

}

function selectAnswer(button, answer) {

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => {

        btn.disabled = true;

        if(btn.innerText === questions[currentQuestion].correct) {

            btn.style.backgroundColor = "green";

        }

    });

    if(answer === questions[currentQuestion].correct) {

        score++;

    } else {

        button.style.backgroundColor = "red";

    }

    nextBtn.style.display = "inline-block";

}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length) {

        showQuestion();

    } else {

        showScore();

    }

});

function showScore() {

    questionElement.style.display = "none";

    answersElement.style.display = "none";

    nextBtn.style.display = "none";

    scoreElement.innerHTML =

        "Your score: " + score + " / " + questions.length;

}

showQuestion();