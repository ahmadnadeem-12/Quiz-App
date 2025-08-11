const sawal = document.querySelector("#Qu");
const jawab = document.querySelectorAll(".An");
const nextBtn = document.querySelector("#next");

const arr = Array.from(jawab);

const question = [
  {
    que: "1. What is the capital of France?",
    ans: [
      { option: "Paris", correct: true },
      { option: "London", correct: false },
      { option: "Berlin", correct: false },
      { option: "Madrid", correct: false },
    ]
  },
  {
    que: "2. Which language is used for styling web pages?",
    ans: [
      { option: "HTML", correct: false },
      { option: "CSS", correct: true },
      { option: "Python", correct: false },
      { option: "C++", correct: false },
    ]
  },
  {
    que: "3. What does HTML stand for?",
    ans: [
      { option: "Home Tool Markup Language", correct: false },
      { option: "Hyperlinks and Text Markup Language", correct: false },
      { option: "Hyper Text Markup Language", correct: true },
      { option: "Highlevel Text Machine Language", correct: false },
    ]
  },
  {
    que: "4. Which planet is known as the Red Planet?",
    ans: [
      { option: "Earth", correct: false },
      { option: "Mars", correct: true },
      { option: "Jupiter", correct: false },
      { option: "Venus", correct: false },
    ]
  },
  {
    que: "5. Who wrote 'Romeo and Juliet'?",
    ans: [
      { option: "Charles Dickens", correct: false },
      { option: "Jane Austen", correct: false },
      { option: "Leo Tolstoy", correct: false },
      { option: "William Shakespeare", correct: true },
    ]
  },
  {
    que: "6. What is the largest ocean on Earth?",
    ans: [
      { option: "Atlantic Ocean", correct: false },
      { option: "Pacific Ocean", correct: true },
      { option: "Indian Ocean", correct: false },
      { option: "Arctic Ocean", correct: false },
    ]
  },
  {
    que: "7. Which tag is used to define a JavaScript in HTML?",
    ans: [
      { option: "<script>", correct: true },
      { option: "<js>", correct: false },
      { option: "<javascript>", correct: false },
      { option: "<code>", correct: false },
    ]
  },
  {
    que: "8. What is the square root of 64?",
    ans: [
      { option: "6", correct: false },
      { option: "7", correct: false },
      { option: "8", correct: true },
      { option: "9", correct: false },
    ]
  },
  {
    que: "9. Which year did World War II end?",
    ans: [
      { option: "1941", correct: false },
      { option: "1945", correct: true },
      { option: "1939", correct: false },
      { option: "1950", correct: false },
    ]
  },
  {
    que: "10. What is the chemical symbol for water?",
    ans: [
      { option: "H₂", correct: false },
      { option: "O₂", correct: false },
      { option: "HO", correct: false },
      { option: "H₂O", correct: true },
    ]
  }
];

let currentIndex = 0;
let score = 0;


function showQuestion(index) {
  sawal.textContent = question[index].que;

  arr.forEach((btn, i) => {
    btn.textContent = question[index].ans[i].option;
    btn.classList.remove("green", "red");
    btn.disabled = false;
  });
}


arr.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    const isCorrect = question[currentIndex].ans[i].correct;

    if (isCorrect) {
      btn.classList.add("green");
      score++;
    } else {
      btn.classList.add("red");
      const correctIndex = question[currentIndex].ans.findIndex(a => a.correct);
      arr[correctIndex].classList.add("green");
    }

    arr.forEach(b => b.disabled = true);
  });
});


nextBtn.addEventListener("click", () => {
  if (nextBtn.textContent === "Restart") {
    currentIndex = 0;
    score = 0;
    nextBtn.textContent = "Next"; 
    showQuestion(currentIndex);
    return;
  }


  const anySelected = arr.some(btn => btn.classList.contains("green") || btn.classList.contains("red"));
  if (!anySelected) {
    alert("Please select at least one option before continuing!");
    return;
  }

  currentIndex++;

  if (currentIndex < question.length) {
    showQuestion(currentIndex);
  } else {
    sawal.textContent = `Quiz Finished! Your Score: ${score} / ${question.length}`;
    arr.forEach(btn => {
      btn.textContent = "";
      btn.classList.remove("green", "red");
      btn.disabled = true;
    });
    nextBtn.textContent = "Restart";
  }
});

showQuestion(currentIndex);
