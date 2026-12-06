
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const generateBtn = document.getElementById("generateBtn");
const historyContainer = document.getElementById("historyContainer");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");


// Generate a new quote
async function generateQuote() {
    generateBtn.disabled = true;
    generateBtn.textContent = "Loading...";

    try {
        // Get quote from external API
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch quote");
        }

        const data = await response.json();

        // Display quote
        quoteText.textContent = data.quote;
        quoteAuthor.textContent = "- " + data.author;

        // Save quote in Flask database
        const saveResponse = await fetch("/save-quote", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quote: data.quote,
                author: data.author
            })
        });

        if (!saveResponse.ok) {
            throw new Error("Unable to save quote");
        }

        // Refresh history
        loadHistory();

    } catch (error) {
        alert("Unable to generate or save quote. Please try again.");
        console.log(error);
    }

    generateBtn.disabled = false;
    generateBtn.textContent = "Generate New Quote";
}


// Load saved quote history
async function loadHistory() {
    try {
        const response = await fetch("/history");

        if (!response.ok) {
            throw new Error("Unable to load history");
        }

        const history = await response.json();

        historyContainer.innerHTML = "";

        if (history.length === 0) {
            historyContainer.textContent = "No quote history available.";
            return;
        }

        history.forEach(function(item) {
            const historyItem = document.createElement("div");
            historyItem.className = "history-item";

            const quote = document.createElement("p");
            quote.textContent = '"' + item.quote + '"';

            const author = document.createElement("small");
            author.textContent = "- " + item.author;

            historyItem.appendChild(quote);
            historyItem.appendChild(author);

            historyContainer.appendChild(historyItem);
        });

    } catch (error) {
        console.log(error);
    }
}


// Clear history
async function clearHistory() {
    if (!confirm("Are you sure you want to clear quote history?")) {
        return;
    }

    try {
        const response = await fetch("/history", {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to clear history");
        }

        loadHistory();

    } catch (error) {
        alert("Unable to clear history.");
        console.log(error);
    }
}


// Button events
generateBtn.addEventListener("click", generateQuote);
clearHistoryBtn.addEventListener("click", clearHistory);


// Load history when page opens
loadHistory();
