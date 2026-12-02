const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("quote-author");
const quoteButton = document.getElementById("new-quote-btn");

async function getDailyQuote(){

    quoteText.textContent = "Fetching a fresh quote...";

    try{

        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `${data.author}`;

    }

    catch(error){

        quoteText.textContent = "Keep pushing";
        quoteAuthor.textContent = "- FitTrack";

    }

}

getDailyQuote();
quoteButton.addEventListener("click", getDailyQuote());