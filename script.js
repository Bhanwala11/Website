// Stem Squad — Green Energy Hub interactions

// Simple electricity-use calculator:
// Energy (kWh) = Power (W) × Hours × Days ÷ 1000
const powerInput = document.getElementById("power");
const usageInput = document.getElementById("usage");
const daysInput = document.getElementById("days");
const energyResult = document.getElementById("energy-result");
const calculationNote = document.getElementById("calculation-note");

document.getElementById("calculate-btn").addEventListener("click", () => {
  const power = Number(powerInput.value);
  const hours = Number(usageInput.value);
  const days = Number(daysInput.value);

  if (!Number.isFinite(power) || !Number.isFinite(hours) || !Number.isFinite(days) ||
      power <= 0 || power > 100000 || hours < 0 || hours > 24 ||
      days < 1 || days > 365) {
    energyResult.textContent = "Check your values";
    calculationNote.textContent = "Enter power above 0 W, hours from 0 to 24, and days from 1 to 365.";
    return;
  }

  const energy = (power * hours * days) / 1000;
  energyResult.textContent = `${energy.toFixed(2)} kWh`;
  calculationNote.textContent = `${power} W × ${hours} hours × ${days} days ÷ 1000`;
});

// Ten-question renewable-energy quiz.
const quizQuestions = [
  {
    question: "Which renewable energy source uses sunlight?",
    answers: ["Solar energy", "Coal energy", "Diesel energy", "Petrol energy"],
    correct: 0,
    explanation: "Solar panels convert sunlight into electrical energy."
  },
  {
    question: "What makes wind turbines turn?",
    answers: ["Underground rocks", "Moving air", "Ocean salt", "Sunlight only"],
    correct: 1,
    explanation: "Moving air (wind) pushes the turbine blades and makes them spin."
  },
  {
    question: "Which of these is a fossil fuel?",
    answers: ["Wind", "Sunlight", "Coal", "Flowing water"],
    correct: 2,
    explanation: "Coal is a fossil fuel formed over millions of years."
  },
  {
    question: "What does a solar panel produce?",
    answers: ["Plastic", "Electricity", "Petrol", "Wind"],
    correct: 1,
    explanation: "A solar panel converts light energy from the Sun into electricity."
  },
  {
    question: "Which renewable source uses flowing water?",
    answers: ["Hydropower", "Geothermal energy", "Biomass", "Natural gas"],
    correct: 0,
    explanation: "Hydropower uses moving water to turn turbines."
  },
  {
    question: "Which action helps save electricity?",
    answers: ["Leaving lights on", "Opening the fridge often", "Switching off unused lights", "Keeping devices charging all day"],
    correct: 2,
    explanation: "Turning off lights when they are not needed avoids wasting electricity."
  },
  {
    question: "Where does geothermal energy come from?",
    answers: ["The Moon", "Inside the Earth", "Clouds", "Ocean waves only"],
    correct: 1,
    explanation: "Geothermal energy uses heat from inside the Earth."
  },
  {
    question: "What is one job of a battery in a renewable-energy system?",
    answers: ["Create sunlight", "Store energy", "Make wind", "Stop all pollution"],
    correct: 1,
    explanation: "Batteries can store electricity so it can be used later."
  },
  {
    question: "Which bulb generally uses less electricity for the same light?",
    answers: ["LED bulb", "Old incandescent bulb", "Candle", "Oil lamp"],
    correct: 0,
    explanation: "LED bulbs are usually much more energy-efficient than traditional incandescent bulbs."
  },
  {
    question: "Why is renewable energy useful?",
    answers: ["It always costs nothing", "It can be naturally replenished", "It never needs equipment", "It works only at night"],
    correct: 1,
    explanation: "Renewable sources are replenished naturally, although each technology has limits and impacts."
  }
];

let currentQuestion = 0;
let totalScore = 0;
let hasAnswered = false;

const questionCount = document.getElementById("question-count");
const scoreCount = document.getElementById("score-count");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const answerList = document.getElementById("answer-list");
const quizFeedback = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");
const restartButton = document.getElementById("restart-quiz");

function showQuestion() {
  const item = quizQuestions[currentQuestion];
  hasAnswered = false;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  scoreCount.textContent = `Score: ${totalScore}`;
  progressBar.style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;
  questionText.textContent = item.question;
  quizFeedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? "See my result →" : "Next question →";

  answerList.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    answerList.appendChild(button);
  });
}

function chooseAnswer(selectedIndex) {
  if (hasAnswered) return;
  hasAnswered = true;

  const item = quizQuestions[currentQuestion];
  const buttons = answerList.querySelectorAll("button");
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    if (index === selectedIndex && selectedIndex !== item.correct) button.classList.add("incorrect");
  });

  if (selectedIndex === item.correct) {
    totalScore += 1;
    quizFeedback.textContent = `✓ Correct! ${item.explanation}`;
  } else {
    quizFeedback.textContent = `Not quite. ${item.explanation}`;
  }

  scoreCount.textContent = `Score: ${totalScore}`;
  nextButton.disabled = false;
}

function finishQuiz() {
  questionCount.textContent = "Quiz completed!";
  progressBar.style.width = "100%";
  questionText.textContent = `You scored ${totalScore} out of ${quizQuestions.length}!`;
  answerList.innerHTML = "";
  quizFeedback.textContent = totalScore === quizQuestions.length
    ? "Amazing work! You're a Green Energy Champion. 🌟"
    : "Great effort! Read the explanations and try again to improve your score. 🌱";
  nextButton.disabled = true;
  nextButton.textContent = "Quiz completed";
}

nextButton.addEventListener("click", () => {
  if (!hasAnswered) return;
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion += 1;
    showQuestion();
  } else {
    finishQuiz();
  }
});

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  totalScore = 0;
  showQuestion();
});

showQuestion();
