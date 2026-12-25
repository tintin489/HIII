
const questions = [
    {
        question: "Are you happy today? 😊",
        answers: ["Yes! 😊", "A little bit 🥺", "Not really 😔"]
    },
    {
        question: "How was your day? 🌷",
        answers: ["Amazing! 💗", "Just okay 🙂", "A little tiring 😴"]
    },
    {
        question: "Did something make you smile today? ✨",
        answers: ["Yes! 💕", "Maybe hehe", "Not yet 🥺"]
    },
    {
        question: "Is there anything bothering you? 💌",
        answers: ["No, I'm okay!", "A little something", "Yes, actually"]
    },
    {
        question: "What do you need right now? 🌸",
        answers: ["Rest 😴", "Someone to listen 💗", "A little happiness 😊"]
    }
];

let currentQuestion = 0;
let responses = [];

function answer(choice) {
    responses.push(choice);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    q.answers.forEach(choice => {
        const button = document.createElement("button");
        button.textContent = choice;
        button.onclick = () => answer(choice);
        answers.appendChild(button);
    });
}

function showResult() {
    document.getElementById("question-box").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("result-title").textContent =
        "Thank you for sharing! 💗";

    document.getElementById("result-message").textContent =
        "Whatever kind of day you had, I hope tomorrow brings you more reasons to smile. You deserve kindness, happiness, and peaceful days. Never forget to take care of yourself! 🌷";
}

function restart() {
    currentQuestion = 0;
    responses = [];

    document.getElementById("result").classList.add("hidden");
    document.getElementById("question-box").classList.remove("hidden");

    showQuestion();
}
