
document.addEventListener("DOMContentLoaded", function () {

    // HTML elements
    const totalCards = document.getElementById("totalCards");
    const currentCard = document.getElementById("currentCard");
    const cardTitle = document.getElementById("cardTitle");
    const cardContent = document.getElementById("cardContent");

    const flashcard = document.getElementById("flashcard");
    const showAnswerBtn = document.getElementById("showAnswerBtn");
    const previousBtn = document.getElementById("previousBtn");
    const nextBtn = document.getElementById("nextBtn");

    const questionInput = document.getElementById("questionInput");
    const answerInput = document.getElementById("answerInput");

    const addBtn = document.getElementById("addBtn");
    const editBtn = document.getElementById("editBtn");
    const deleteBtn = document.getElementById("deleteBtn");

    const searchCards = document.getElementById("searchCards");
    const flashcardList = document.getElementById("flashcardList");
    const collectionCount = document.getElementById("collectionCount");

    // Sample flashcards
    const sampleCards = [
        {
            question: "What is HTML?",
            answer: "HTML stands for HyperText Markup Language."
        },
        {
            question: "What is CSS?",
            answer: "CSS is used to style web pages."
        },
        {
            question: "What is JavaScript?",
            answer: "JavaScript makes websites interactive."
        }
    ];

    // Load saved flashcards
    let flashcards = [];

    try {
        const savedCards = localStorage.getItem("flashcards");
        flashcards = savedCards ? JSON.parse(savedCards) : sampleCards;
        if (!Array.isArray(flashcards)) flashcards = sampleCards;
    } catch (error) {
        flashcards = sampleCards;
    }

    let currentIndex = 0;
    let answerVisible = false;

    let reviewedCards = [];

    try {
        reviewedCards = JSON.parse(
            localStorage.getItem("flashlyReviewedCards")
        ) || [];
    } catch (error) {
        reviewedCards = [];
    }

    // Save flashcards
    function saveFlashcards() {
        localStorage.setItem("flashcards", JSON.stringify(flashcards));
    }

    // Update learning progress
    function updateLearningProgress() {
        const reviewedCount = flashcards.filter(card =>
            reviewedCards.includes(card.question)
        ).length;

        const percentage = flashcards.length
            ? Math.round((reviewedCount / flashcards.length) * 100)
            : 0;

        const progressPercent = document.getElementById("progressPercent");
        const progressBar = document.getElementById("progressBar");
        const progressText = document.getElementById("progressText");

        if (progressPercent) progressPercent.textContent = percentage + "%";
        if (progressBar) progressBar.style.width = percentage + "%";

        if (progressText) {
            progressText.textContent =
                reviewedCount + " of " + flashcards.length + " cards reviewed";
        }
    }

    // Display current flashcard
    function displayCard() {
        totalCards.textContent = flashcards.length;

        if (flashcards.length === 0) {
            currentIndex = 0;
            currentCard.textContent = "0";
            cardTitle.textContent = "No Flashcards";
            cardContent.textContent = "Add a new flashcard to start learning.";
            showAnswerBtn.textContent = "Show Answer";
            answerVisible = false;

            if (flashcard) flashcard.classList.remove("flipped");

            updateLearningProgress();
            renderFlashcardCollection();
            return;
        }

        if (currentIndex >= flashcards.length) currentIndex = 0;
        if (currentIndex < 0) currentIndex = flashcards.length - 1;

        currentCard.textContent = currentIndex + 1;

        cardTitle.textContent = flashcards[currentIndex].question;

        if (answerVisible) {
            cardContent.textContent = flashcards[currentIndex].answer;
            showAnswerBtn.textContent = "Hide Answer";
        } else {
            cardContent.textContent =
                "Think about the answer, then click Show Answer!";
            showAnswerBtn.textContent = "Show Answer";
        }

        if (flashcard) {
            flashcard.classList.toggle("flipped", answerVisible);
        }

        questionInput.value = flashcards[currentIndex].question;
        answerInput.value = flashcards[currentIndex].answer;

        updateLearningProgress();
        renderFlashcardCollection();
    }

    // Show or hide answer
    showAnswerBtn.addEventListener("click", function (event) {
        event.preventDefault();

        if (flashcards.length === 0) return;

        answerVisible = !answerVisible;

        if (answerVisible) {
            const question = flashcards[currentIndex].question;

            if (!reviewedCards.includes(question)) {
                reviewedCards.push(question);
                localStorage.setItem(
                    "flashlyReviewedCards",
                    JSON.stringify(reviewedCards)
                );
            }
        }

        displayCard();
    });

    // Next card
    nextBtn.addEventListener("click", function (event) {
        event.preventDefault();

        if (flashcards.length === 0) return;

        currentIndex++;
        answerVisible = false;
        displayCard();
    });

    // Previous card
    previousBtn.addEventListener("click", function (event) {
        event.preventDefault();

        if (flashcards.length === 0) return;

        currentIndex--;
        answerVisible = false;
        displayCard();
    });

    // Add new flashcard
    addBtn.addEventListener("click", function (event) {
        event.preventDefault();

        const question = questionInput.value.trim();
        const answer = answerInput.value.trim();

        if (!question || !answer) {
            alert("Please enter both question and answer!");
            return;
        }

        flashcards.push({ question, answer });

        currentIndex = flashcards.length - 1;
        answerVisible = false;

        saveFlashcards();
        displayCard();

        questionInput.value = "";
        answerInput.value = "";

        alert("Flashcard added successfully!");
    });

    // Edit flashcard
    editBtn.addEventListener("click", function (event) {
        event.preventDefault();

        if (flashcards.length === 0) {
            alert("No flashcard available to update!");
            return;
        }

        const question = questionInput.value.trim();
        const answer = answerInput.value.trim();

        if (!question || !answer) {
            alert("Please enter both question and answer!");
            return;
        }

        const oldQuestion = flashcards[currentIndex].question;

        reviewedCards = reviewedCards.filter(
            item => item !== oldQuestion
        );

        flashcards[currentIndex] = { question, answer };

        answerVisible = false;

        localStorage.setItem(
            "flashlyReviewedCards",
            JSON.stringify(reviewedCards)
        );

        saveFlashcards();
        displayCard();

        alert("Flashcard updated successfully!");
    });

    // Delete flashcard
    deleteBtn.addEventListener("click", function (event) {
        event.preventDefault();

        if (flashcards.length === 0) {
            alert("No flashcard available to delete!");
            return;
        }

        const confirmDelete = confirm(
            "Are you sure you want to delete this flashcard?"
        );

        if (confirmDelete) {
            const deletedQuestion = flashcards[currentIndex].question;

            flashcards.splice(currentIndex, 1);

            reviewedCards = reviewedCards.filter(
                item => item !== deletedQuestion
            );

            localStorage.setItem(
                "flashlyReviewedCards",
                JSON.stringify(reviewedCards)
            );

            if (currentIndex >= flashcards.length) {
                currentIndex = flashcards.length - 1;
            }

            answerVisible = false;

            saveFlashcards();
            displayCard();

            alert("Flashcard deleted successfully!");
        }
    });

    // Display flashcard collection
    function renderFlashcardCollection(searchTerm = "") {
        if (!flashcardList || !collectionCount) return;

        const filteredCards = flashcards
            .map((card, index) => ({ ...card, originalIndex: index }))
            .filter(card =>
                card.question.toLowerCase().includes(searchTerm.toLowerCase())
            );

        collectionCount.textContent = flashcards.length + " cards";
        flashcardList.innerHTML = "";

        if (filteredCards.length === 0) {
            flashcardList.innerHTML =
                '<div class="empty-collection">No flashcards found. Try another search!</div>';
            return;
        }

        filteredCards.forEach(card => {
            const item = document.createElement("div");
            item.className = "collection-item";

            const label = document.createElement("span");
            label.textContent = "FLASHCARD " + (card.originalIndex + 1);

            const question = document.createElement("h4");
            question.textContent = card.question;

            const answer = document.createElement("p");
            answer.textContent = card.answer;

            item.appendChild(label);
            item.appendChild(question);
            item.appendChild(answer);

            item.addEventListener("click", function () {
                currentIndex = card.originalIndex;
                answerVisible = false;

                displayCard();

                document.getElementById("study").scrollIntoView({
                    behavior: "smooth"
                });
            });

            flashcardList.appendChild(item);
        });
    }

    // Search flashcards
    if (searchCards) {
        searchCards.addEventListener("input", function () {
            renderFlashcardCollection(this.value);
        });
    }

    // Sidebar active link
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // Initial display
    displayCard();

});
