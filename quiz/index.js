let questions = [
    {
        question: "Who is the most dramatic person in our cousins' gang?",
        options: ["Varsha", "Akshaya", "Pavani", "Tejaswini"],
        correctOption: "Akshaya"
    },
    {
        question: "Who is always busy gossiping?",
        options: ["Pavani", "Ruchitha", "TEJU", "ALL 6 EXCEPT Vinay and Rohith"],
        correctOption: "ALL 6 EXCEPT Vinay and Rohith"
    },
    {
        question: "Who is the quietest person in our gang?",
        options: ["Ruchitha", "Vinay", "Rohith", "Shravani"],
        correctOption: "Vinay"
    },
    {
        question: "Who is the most beautiful?",
        options: ["Tejaswini", "Varsha", "Pavani", "Akshaya"],
        correctOption: "Varsha"
    },
    {
        question: "Who is the laziest person in our gang?",
        options: ["Pavani", "Akshaya", "Tejaswini", "Vinay"],
        correctOption: "Tejaswini"
    },
    {
        question: "Who takes the most selfies?",
        options: ["Akshaya", "Tejaswini", "Ruchitha", "Shravani"],
        correctOption: "Akshaya"
    },
    {
        question: "Who eats the most food?",
        options: ["Vinay", "Rohith", "Akshaya", "Pavani"],
        correctOption: "Rohith"
    },
    {
        question: "Who is the shortest among all the cousins?",
        options: ["Shravani", "Pavani", "Ruchitha", "Varsha"],
        correctOption: "Ruchitha"
    },
    {
        question: "Who is the cutest among all the cousins?",
        options: ["Kannaya", "Tejaswini", "Pavani", "Akshaya"],
        correctOption: "Kannaya"
    },
    {
        question: "Who has the most attitude?",
        options: ["Tejaswini", "Pavani", "Vinay", "Ruchitha"],
        correctOption: "Pavani"
    },
    {
        question: "Who is the boss of our cousins' gang and always acts strict?",
        options: ["Ruchitha", "Vinay", "Rohith", "Shravani"],
        correctOption: "Shravani"
    },
    {
        question: "Who is the best dancer in our cousins' gang?",
        options: ["Rohith", "Vinay", "Except vinay nd rohith", "ALL 8"],
        correctOption: "ALL 8"
    }
];

let instructionsContainer = document.getElementById("instructions-container");
let questionsContainer = document.getElementById("questions-container");
let resultContainer = document.getElementById("result-container");
let startBtn = document.getElementById("startBtn");
let quest = document.getElementById("quest");
let btns = document.getElementsByClassName("btn");
let result = document.getElementById("result");

let is_clicked = false;
let marks = 0;
let count = 0;
let rightAnswers = 0;
let wrongAnswers = 0;

// Initial display
instructionsContainer.style.display = "block";
questionsContainer.style.display = "none";
resultContainer.style.display = "none";

// Start and Next button
startBtn.onclick = function () {

    // Display final result
    if (count == questions.length) {

        instructionsContainer.style.display = "none";
        questionsContainer.style.display = "none";
        resultContainer.style.display = "block";

        result.innerHTML =
            "Your Marks: " + marks + " / " + (questions.length * 2) +
            "<br><br>Right Answers: " + rightAnswers +
            "<br><br>Wrong Answers: " + wrongAnswers;

        startBtn.textContent = "Play Again";

        count = 0;
        marks = 0;
        rightAnswers = 0;
        wrongAnswers = 0;

        return;
    }

    // Reset for a new game
    if (count === 0) {
        instructionsContainer.style.display = "none";
        questionsContainer.style.display = "block";
        resultContainer.style.display = "none";
    }

    instructionsContainer.style.display = "none";
    questionsContainer.style.display = "block";
    resultContainer.style.display = "none";

    startBtn.textContent = "Next";

    // Display question
    quest.textContent = questions[count].question;

    // Display options
    for (let i = 0; i < 4; i++) {
        btns[i].textContent = questions[count].options[i];
        btns[i].style.backgroundColor = "white";
    }

    count++;
    is_clicked = false;
};

// Answer checking
for (let i = 0; i < 4; i++) {

    btns[i].onclick = function () {

        if (is_clicked) {
            return;
        }

        is_clicked = true;

        if (btns[i].textContent == questions[count - 1].correctOption) {

            // Correct answer
            btns[i].style.backgroundColor = "green";
            marks += 2;
            rightAnswers++;

        } else {

            // Wrong answer
            btns[i].style.backgroundColor = "red";
            marks--;
            wrongAnswers++;

            // Highlight correct answer
            for (let j = 0; j < 4; j++) {

                if (btns[j].textContent == questions[count - 1].correctOption) {
                    btns[j].style.backgroundColor = "green";
                }

            }
        }

    };
}