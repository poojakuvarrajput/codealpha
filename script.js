let flashcards = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "2 + 2?", answer: "4" },
  { question: "Largest planet?", answer: "Jupiter" }
];

let currentCard = 0;

function renderCard() {
  const front = document.getElementById("flashcard-front");
  const back = document.getElementById("flashcard-back");

  front.textContent = flashcards[currentCard].question;
  back.textContent = flashcards[currentCard].answer;

  front.classList.remove("hidden");
  back.classList.add("hidden");
}

function showAnswer() {
  document.getElementById("flashcard-front").classList.add("hidden");
  document.getElementById("flashcard-back").classList.remove("hidden");
}

function nextCard() {
  if (currentCard < flashcards.length - 1) currentCard++;
  renderCard();
}

function prevCard() {
  if (currentCard > 0) currentCard--;
  renderCard();
}

function addCard() {
  const question = prompt("Enter question:");
  const answer = prompt("Enter answer:");
  if (question && answer) {
    flashcards.push({ question, answer });
    currentCard = flashcards.length - 1;
    renderCard();
  }
}

function editCard() {
  const question = prompt("Edit question:", flashcards[currentCard].question);
  const answer = prompt("Edit answer:", flashcards[currentCard].answer);
  if (question && answer) {
    flashcards[currentCard] = { question, answer };
    renderCard();
  }
}

function deleteCard() {
  if (flashcards.length === 0) return;
  if (confirm("Delete this flashcard?")) {
    flashcards.splice(currentCard, 1);
    currentCard = Math.max(0, currentCard - 1);
    if (flashcards.length > 0) {
      renderCard();
    } else {
      document.getElementById("flashcard-front").textContent = "No cards available.";
      document.getElementById("flashcard-back").textContent = "";
    }
  }
}

// Initialize
renderCard();
