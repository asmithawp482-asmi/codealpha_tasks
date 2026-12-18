
document.addEventListener("DOMContentLoaded", () => {

    const words = [
        {
            word: "Serendipity",
            pronunciation: "/ˌser.ənˈdɪp.ə.ti/",
            meaning: "The occurrence of happy and unexpected discoveries.",
            example: "Meeting an old friend was pure serendipity."
        },
        {
            word: "Resilience",
            pronunciation: "/rɪˈzɪl.jəns/",
            meaning: "The ability to recover from difficulties.",
            example: "Her resilience helped her overcome challenges."
        },
        {
            word: "Eloquent",
            pronunciation: "/ˈel.ə.kwənt/",
            meaning: "Fluent or persuasive in speaking or writing.",
            example: "He gave an eloquent speech."
        },
        {
            word: "Tranquil",
            pronunciation: "/ˈtræŋ.kwɪl/",
            meaning: "Free from disturbance; calm and peaceful.",
            example: "We enjoyed a tranquil morning."
        },
        {
            word: "Curiosity",
            pronunciation: "/ˌkjʊr.iˈɑː.sə.t̬i/",
            meaning: "A strong desire to know or learn something.",
            example: "Curiosity encouraged her to explore science."
        },
        {
            word: "Gratitude",
            pronunciation: "/ˈɡræt̬.ə.tuːd/",
            meaning: "The feeling of being thankful.",
            example: "She expressed gratitude for the support."
        },
        {
            word: "Ambition",
            pronunciation: "/æmˈbɪʃ.ən/",
            meaning: "A strong desire to achieve something.",
            example: "His ambition inspired him to work hard."
        },
        {
            word: "Illuminate",
            pronunciation: "/ɪˈluː.mə.neɪt/",
            meaning: "To make something clear or easier to understand.",
            example: "The teacher used examples to illuminate the topic."
        }
    ];

    const questions = [
        {
            question: 'What does "Serendipity" mean?',
            options: [
                "A happy unexpected discovery",
                "A difficult journey",
                "A type of language",
                "A strong disagreement"
            ],
            answer: 0
        },
        {
            question: 'What is the meaning of "Resilience"?',
            options: [
                "Being careless",
                "Recovering from difficulties",
                "Feeling confused",
                "Moving quickly"
            ],
            answer: 1
        },
        {
            question: 'Choose the meaning of "Tranquil".',
            options: [
                "Angry",
                "Noisy",
                "Calm and peaceful",
                "Excited"
            ],
            answer: 2
        },
        {
            question: 'What does "Gratitude" mean?',
            options: [
                "Thankfulness",
                "Fear",
                "Surprise",
                "Ambition"
            ],
            answer: 0
        },
        {
            question: 'What is "Eloquent"?',
            options: [
                "Very quiet",
                "Persuasive in speaking",
                "Very tired",
                "Uncertain"
            ],
            answer: 1
        }
    ];

    const wordElement = document.getElementById("word");
    const pronunciationElement = document.getElementById("pronunciation");
    const meaningElement = document.getElementById("meaning");
    const exampleElement = document.getElementById("example");
    const wordNumber = document.getElementById("wordNumber");

    const saveWordBtn = document.getElementById("saveWordBtn");
    const previousWord = document.getElementById("previousWord");
    const nextWord = document.getElementById("nextWord");

    const optionsElement = document.getElementById("options");
    const questionElement = document.getElementById("question");
    const questionCount = document.getElementById("questionCount");
    const feedback = document.getElementById("feedback");
    const nextQuestion = document.getElementById("nextQuestion");

    const learnedCount = document.getElementById("learnedCount");
    const quizScore = document.getElementById("quizScore");
    const savedCount = document.getElementById("savedCount");
    const savedWords = document.getElementById("savedWords");
    const streakElement = document.getElementById("streak");

    let currentWordIndex = 0;
    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;

    let learned = JSON.parse(localStorage.getItem("linguaLearned") || "[]");
    let saved = JSON.parse(localStorage.getItem("linguaSaved") || "[]");
    let bestScore = Number(localStorage.getItem("linguaBestScore")) || 0;

    function updateStats() {
        learnedCount.textContent = learned.length;
        savedCount.textContent = saved.length;
        quizScore.textContent = bestScore + "%";
        streakElement.textContent = learned.length > 0 ? "1" : "0";
    }

    function displayWord() {
        const word = words[currentWordIndex];

        wordElement.textContent = word.word;
        pronunciationElement.textContent = word.pronunciation;
        meaningElement.textContent = word.meaning;
        exampleElement.textContent = word.example;

        wordNumber.textContent =
            "WORD " + String(currentWordIndex + 1).padStart(2, "0");

        const isSaved = saved.some(item => item.word === word.word);

        saveWordBtn.textContent = isSaved ? "♥ Saved" : "♡ Save word";
    }

    function markAsLearned(word) {
        if (!learned.includes(word)) {
            learned.push(word);
            localStorage.setItem("linguaLearned", JSON.stringify(learned));
        }
        updateStats();
    }

    nextWord.addEventListener("click", () => {
        markAsLearned(words[currentWordIndex].word);

        currentWordIndex = (currentWordIndex + 1) % words.length;
        displayWord();
    });

    previousWord.addEventListener("click", () => {
        currentWordIndex =
            (currentWordIndex - 1 + words.length) % words.length;

        displayWord();
    });

    saveWordBtn.addEventListener("click", () => {
        const word = words[currentWordIndex];
        const exists = saved.some(item => item.word === word.word);

        if (exists) {
            saved = saved.filter(item => item.word !== word.word);
        } else {
            saved.push(word);
        }

        localStorage.setItem("linguaSaved", JSON.stringify(saved));

        displayWord();
        renderSavedWords();
        updateStats();
    });

    function renderSavedWords() {
        savedWords.innerHTML = "";

        if (saved.length === 0) {
            savedWords.innerHTML =
                '<p class="empty-state">Your saved words will appear here.</p>';
            return;
        }

        saved.forEach(word => {
            const card = document.createElement("div");
            card.className = "saved-word-card";

            const title = document.createElement("h3");
            title.textContent = word.word;

            const description = document.createElement("p");
            description.textContent = word.meaning;

            const remove = document.createElement("button");
            remove.textContent = "♥ Remove";

            remove.addEventListener("click", () => {
                saved = saved.filter(item => item.word !== word.word);

                localStorage.setItem(
                    "linguaSaved",
                    JSON.stringify(saved)
                );

                renderSavedWords();
                displayWord();
                updateStats();
            });

            card.append(title, description, remove);
            savedWords.appendChild(card);
        });
    }

    function displayQuestion() {
        const question = questions[currentQuestionIndex];

        answered = false;
        feedback.textContent = "";
        optionsElement.innerHTML = "";

        questionCount.textContent =
            "QUESTION " + String(currentQuestionIndex + 1).padStart(2, "0");

        questionElement.textContent = question.question;
        nextQuestion.disabled = true;

        question.options.forEach((option, index) => {
            const button = document.createElement("button");

            button.className = "option-btn";
            button.textContent = option;

            button.addEventListener("click", () => {
                if (answered) return;

                answered = true;

                const buttons = optionsElement.querySelectorAll("button");

                buttons.forEach((btn, i) => {
                    btn.disabled = true;

                    if (i === question.answer) {
                        btn.classList.add("correct");
                    }
                });

                if (index === question.answer) {
                    score++;
                    feedback.textContent = "✓ Correct answer! Well done.";
                    feedback.style.color = "#38865f";
                } else {
                    button.classList.add("wrong");
                    feedback.textContent =
                        "Not quite! The correct answer is highlighted.";
                    feedback.style.color = "#c16a5e";
                }

                nextQuestion.disabled = false;
            });

            optionsElement.appendChild(button);
        });
    }

    nextQuestion.addEventListener("click", () => {
        if (!answered) return;

        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            displayQuestion();
        } else {
            const result = Math.round(
                (score / questions.length) * 100
            );

            bestScore = Math.max(bestScore, result);

            localStorage.setItem("linguaBestScore", bestScore);

            questionElement.textContent =
                "Quiz completed! Your score: " + result + "%";

            questionCount.textContent = "RESULT";
            optionsElement.innerHTML = "";
            feedback.textContent = "Great effort! Keep learning new words.";
            feedback.style.color = "#38865f";

            nextQuestion.textContent = "Try again ↻";
            nextQuestion.disabled = false;

            updateStats();
            nextQuestion.onclick = restartQuiz;
        }
    });

    function restartQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        nextQuestion.textContent = "Next question →";
        nextQuestion.onclick = null;
        displayQuestion();
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    displayWord();
    displayQuestion();
    renderSavedWords();
    updateStats();

});
