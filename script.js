// 1. Default Flashcards

const defaultFlashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style webpages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes webpages interactive."
    },
    {
        question: "What is a website?",
        answer: "A website is a collection of webpages."
    },
    {
        question: "What is a web browser?",
        answer: "A browser is used to access websites."
    },
    {
        question: "What is VS Code?",
        answer: "VS Code is a code editor."
    },
    {
        question: "What is an HTML tag?",
        answer: "An HTML tag defines an element on a webpage."
    },
    {
        question: "What is the use of CSS?",
        answer: "CSS controls colors, layouts, fonts and designs."
    },
    {
        question: "What is a JavaScript variable?",
        answer: "A variable stores data values."
    },
    {
        question: "What is an array?",
        answer: "An array stores multiple values in one variable."
    }
];

// 2. Load Flashcards from Local Storage

let flashcards;

try {
    const savedCards = localStorage.getItem("myFlashcards");
    const parsedCards = savedCards ? JSON.parse(savedCards) : null;

    if (
        Array.isArray(parsedCards) &&
        parsedCards.length > 0 &&
        parsedCards.every(card =>
            card &&
            typeof card.question === "string" &&
            typeof card.answer === "string"
        )
    ) {
        flashcards = parsedCards;
    } else {
        flashcards = defaultFlashcards;
    }
} catch (error) {
    flashcards = defaultFlashcards;
}

// 3. Save Flashcards

function saveFlashcards() {
    localStorage.setItem("myFlashcards", JSON.stringify(flashcards));
}

// 4. Current Card and Score

let currentIndex = 0;
let knownCards = new Set();

// 5. Get HTML Elements

const flashcard = document.getElementById("flashcard");
const question = document.getElementById("question");
const answer = document.getElementById("answer");

const cardNumber = document.getElementById("cardNumber");
const scoreDisplay = document.getElementById("score");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const showBtn = document.getElementById("showAnswer");
const hideBtn = document.getElementById("hideAnswer");
const knownBtn = document.getElementById("knownBtn");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

// 6. Update Progress

function updateProgress() {
    const percentage = Math.round(
        (knownCards.size / flashcards.length) * 100
    );

    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "% Completed";
}

// 7. Display Flashcard

function displayCard() {
    question.textContent = flashcards[currentIndex].question;
    answer.textContent = flashcards[currentIndex].answer;

    flashcard.classList.remove("flipped");

    cardNumber.textContent =
        (currentIndex + 1) + " / " + flashcards.length;

    scoreDisplay.textContent = knownCards.size;

    knownBtn.disabled = knownCards.has(currentIndex);

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;

    updateProgress();
}

// 8. Flip Card

showBtn.addEventListener("click", function() {
    flashcard.classList.add("flipped");
});

// 9. Flip Back

hideBtn.addEventListener("click", function() {
    flashcard.classList.remove("flipped");
});

// 10. Next Card

nextBtn.addEventListener("click", function() {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
});

// 11. Previous Card

prevBtn.addEventListener("click", function() {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
});

// 12. Add New Flashcard

addBtn.addEventListener("click", function() {
    const newQuestion = prompt("Enter your question:");

    if (newQuestion === null || newQuestion.trim() === "") {
        return;
    }

    const newAnswer = prompt("Enter the answer:");

    if (newAnswer === null || newAnswer.trim() === "") {
        return;
    }

    flashcards.push({
        question: newQuestion.trim(),
        answer: newAnswer.trim()
    });

    saveFlashcards();

    currentIndex = flashcards.length - 1;

    displayCard();

    alert("New flashcard added successfully!");
});

// 13. Edit Flashcard

editBtn.addEventListener("click", function() {
    const updatedQuestion = prompt(
        "Edit question:",
        flashcards[currentIndex].question
    );

    if (updatedQuestion === null || updatedQuestion.trim() === "") {
        return;
    }

    const updatedAnswer = prompt(
        "Edit answer:",
        flashcards[currentIndex].answer
    );

    if (updatedAnswer === null || updatedAnswer.trim() === "") {
        return;
    }

    flashcards[currentIndex].question = updatedQuestion.trim();
    flashcards[currentIndex].answer = updatedAnswer.trim();

    knownCards.delete(currentIndex);

    saveFlashcards();
    displayCard();

    alert("Flashcard updated successfully!");
});

// 14. Delete Flashcard

deleteBtn.addEventListener("click", function() {
    if (flashcards.length === 1) {
        alert("At least one flashcard is required!");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {
        flashcards.splice(currentIndex, 1);

        knownCards.clear();

        saveFlashcards();

        if (currentIndex >= flashcards.length) {
            currentIndex = flashcards.length - 1;
        }

        displayCard();

        alert("Flashcard deleted successfully!");
    }
});

// 15. Mark Flashcard as Known

knownBtn.addEventListener("click", function() {
    knownCards.add(currentIndex);

    scoreDisplay.textContent = knownCards.size;

    knownBtn.disabled = true;

    updateProgress();

    alert("Great job! Your score has increased!");
});

// 16. Start Application

displayCard();