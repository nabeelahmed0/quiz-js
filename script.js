const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "None of these",
    ],
    answer: 0,
  },
  {
    question: "Which language is used for styling?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: 1,
  },
  {
    question: "JavaScript is used for?",
    options: ["Structure", "Styling", "Logic", "Design"],
    answer: 2,
  },
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const scoreIncre = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  resetOptions();

  let qLoad = questions[currentQuestion];

  questionText.textContent = qLoad.question;

  optionBtns.forEach((btn, index) => {
    console.log(index);

    btn.innerText = qLoad.options[index];
    btn.onclick = () => checkAnswer(index);
  });
}

function checkAnswer(selected) {
  optionBtns.forEach((btn) => (btn.disabled = true));

  //   use this option with the help of ai

  if (selected === questions[currentQuestion].answer) {
    optionBtns[selected].style.backgroundColor = "green";
    score++;
  } else {
    optionBtns[selected].style.backgroundColor = "red";
    optionBtns[questions[currentQuestion].answer].style.backgroundColor =
      "green";
  }
  scoreIncre.innerText = ` Your Score : ${score}`;
  nextBtn.style.display = "block";
}

function resetOptions() {
  optionBtns.forEach((btn) => {
    btn.disabled = false;
    btn.style.backgroundColor = "";
  });
  nextBtn.style.display = "none";
}
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionText.innerText = `Quiz Finished! Your score: ${score}/${questions.length}`;
    document.querySelector(".options").style.display = "none";
    nextBtn.style.display = "none";
  }
}

loadQuestion();
