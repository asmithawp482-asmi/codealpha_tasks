
document.addEventListener("DOMContentLoaded", () => {

    const quotes = [
        {
            text: "Great things are done by a series of small things brought together.",
            author: "Vincent van Gogh",
            category: "Motivation"
        },
        {
            text: "The secret of getting ahead is getting started.",
            author: "Mark Twain",
            category: "Success"
        },
        {
            text: "Life is what happens when you're busy making other plans.",
            author: "John Lennon",
            category: "Life"
        },
        {
            text: "Knowing yourself is the beginning of all wisdom.",
            author: "Aristotle",
            category: "Wisdom"
        },
        {
            text: "Believe you can and you're halfway there.",
            author: "Theodore Roosevelt",
            category: "Motivation"
        },
        {
            text: "Success is the sum of small efforts repeated day in and day out.",
            author: "Robert Collier",
            category: "Success"
        },
        {
            text: "In the middle of difficulty lies opportunity.",
            author: "Albert Einstein",
            category: "Life"
        },
        {
            text: "Turn your wounds into wisdom.",
            author: "Oprah Winfrey",
            category: "Wisdom"
        },
        {
            text: "It always seems impossible until it's done.",
            author: "Nelson Mandela",
            category: "Motivation"
        },
        {
            text: "Don't watch the clock; do what it does. Keep going.",
            author: "Sam Levenson",
            category: "Success"
        },
        {
            text: "The purpose of our lives is to be happy.",
            author: "Dalai Lama",
            category: "Life"
        },
        {
            text: "Knowing others is intelligence; knowing yourself is true wisdom.",
            author: "Lao Tzu",
            category: "Wisdom"
        }
    ];

    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");
    const quoteCategory = document.getElementById("quoteCategory");

    const favoriteBtn = document.getElementById("favoriteBtn");
    const copyBtn = document.getElementById("copyBtn");
    const shareBtn = document.getElementById("shareBtn");
    const newQuoteBtn = document.getElementById("newQuoteBtn");

    const favoritesList = document.getElementById("favoritesList");
    const savedCount = document.getElementById("savedCount");
    const toast = document.getElementById("toast");

    const categoryButtons = document.querySelectorAll(".category-btn");

    let currentQuote = quotes[0];
    let selectedCategory = "All";
    let previousQuoteIndex = 0;

    let favorites = [];

    try {
        favorites = JSON.parse(
            localStorage.getItem("quoteVerseFavorites")
        ) || [];
    } catch (error) {
        favorites = [];
    }

    // Show notification
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2200);
    }

    // Display quote
    function displayQuote(quote) {
        currentQuote = quote;

        quoteText.textContent = quote.text;
        quoteAuthor.textContent = "— " + quote.author;
        quoteCategory.textContent = "✦ " + quote.category.toUpperCase();

        updateFavoriteButton();

        quoteText.style.animation = "none";
        void quoteText.offsetWidth;
        quoteText.style.animation = "fadeIn 0.5s ease";
    }

    // Generate random quote
    function generateQuote() {
        const availableQuotes = quotes.filter(quote =>
            selectedCategory === "All" ||
            quote.category === selectedCategory
        );

        if (availableQuotes.length === 0) return;

        let randomIndex = Math.floor(
            Math.random() * availableQuotes.length
        );

        const newQuote = availableQuotes[randomIndex];

        if (
            availableQuotes.length > 1 &&
            newQuote.text === currentQuote.text
        ) {
            randomIndex = (randomIndex + 1) % availableQuotes.length;
        }

        displayQuote(availableQuotes[randomIndex]);
    }

    // Check favourite
    function isFavorite(quote) {
        return favorites.some(item => item.text === quote.text);
    }

    // Update favourite icon
    function updateFavoriteButton() {
        const liked = isFavorite(currentQuote);

        favoriteBtn.textContent = liked ? "♥" : "♡";
        favoriteBtn.classList.toggle("liked", liked);
    }

    // Save favourites
    function saveFavorites() {
        localStorage.setItem(
            "quoteVerseFavorites",
            JSON.stringify(favorites)
        );

        renderFavorites();
        updateFavoriteButton();
    }

    // Toggle favourite
    favoriteBtn.addEventListener("click", () => {
        if (isFavorite(currentQuote)) {
            favorites = favorites.filter(
                item => item.text !== currentQuote.text
            );

            showToast("Removed from your collection");
        } else {
            favorites.push(currentQuote);
            showToast("Saved to your collection ♥");
        }

        saveFavorites();
    });

    // Copy quote
    copyBtn.addEventListener("click", async () => {
        const text =
            '"' + currentQuote.text + '" — ' + currentQuote.author;

        try {
            await navigator.clipboard.writeText(text);
            showToast("Quote copied successfully!");
        } catch (error) {
            showToast("Copy is unavailable in this browser.");
        }
    });

    // Share quote
    shareBtn.addEventListener("click", async () => {
        const text =
            '"' + currentQuote.text + '" — ' + currentQuote.author;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "QuoteVerse Inspiration",
                    text: text
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    showToast("Unable to share right now.");
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(text);
                showToast("Quote copied! You can share it now.");
            } catch (error) {
                showToast("Sharing is unavailable in this browser.");
            }
        }
    });

    // Generate new quote
    newQuoteBtn.addEventListener("click", () => {
        generateQuote();
    });

    // Category filter
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            generateQuote();
        });
    });

    // Render favourites
    function renderFavorites() {
        savedCount.textContent =
            favorites.length + " SAVED";

        favoritesList.innerHTML = "";

        if (favorites.length === 0) {
            favoritesList.innerHTML = `
                <div class="empty-state">
                    <span>♡</span>
                    <h3>Your collection starts here.</h3>
                    <p>Save quotes that speak to you.</p>
                </div>
            `;
            return;
        }

        favorites.forEach((quote, index) => {
            const card = document.createElement("div");
            card.className = "favorite-card";

            const text = document.createElement("p");
            text.textContent = '"' + quote.text + '"';

            const author = document.createElement("span");
            author.textContent = "— " + quote.author +
                " · " + quote.category;

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "♥ Remove";

            removeBtn.addEventListener("click", () => {
                favorites.splice(index, 1);
                saveFavorites();
                showToast("Quote removed");
            });

            card.appendChild(text);
            card.appendChild(author);
            card.appendChild(removeBtn);

            favoritesList.appendChild(card);
        });
    }

    // Current date
    const todayDate = document.getElementById("todayDate");

    const today = new Date();

    todayDate.textContent = today.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            month: "long",
            day: "numeric"
        }
    ).toUpperCase();

    // Sidebar navigation
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    // Initial setup
    displayQuote(quotes[0]);
    renderFavorites();

});
