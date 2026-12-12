// Variable creation, quote section
const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("quote-author");
const quoteButton = document.getElementById("new-quote-btn");

// Weather display
const weatherTemp = document.getElementById("weather-temp");
const weatherStatus = document.getElementById("weather-status");

async function getDailyQuote(){

    // Creates a placeholder or loading screen for the quote display, quoteText being the item and textContent being the text
    quoteText.textContent = "Fetching a fresh quote...";

    // Try and Catch, the try{} statement contains the main code that may fail, and the catch{} statement provides a default if the try is unsuccessful
    try{

        // Creates variable "response," waits for response to be fetched from specified URL in json
        const response = await fetch("https://dummyjson.com/quotes/random");

        // Creates variable "data," waits for the response to be downloaded and parse
        const data = await response.json();

        // Gives the quote and the author display their respective information received from data. Information is contained with backquotes, and the ${} is used to specify variables instead of explicit string
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `${data.author}`;

    }

    catch(error){

        // Adds a backup default quote and author in case quote generation, or the try, is unsuccessful
        quoteText.textContent = "Keep pushing";
        quoteAuthor.textContent = "- FitTrack";

    }

}

async function getWeather(){

    try{

        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=37.77&longitude=-122.41&current=temperature_2m");
        const data = await response.json();
        // Takes only the current temperature within 2 miles and creates variable temp
        const temp = data.current.temperature_2m;
        weatherTemp.textContent = `${temp} °C`;
        
        // Gives a relative statement based on the current temperature
        if(temp >= 15 && temp <= 25){
            weatherStatus.textContent = "Great weather!";
        }
        else if(temp < 15){
            weatherStatus.textContent = "It's chilly outside.";
        }
        else{
            weatherStatus.textContent = "It's quite hot outside.";
        }

    }

    catch(error){
        weatherStatus.textContent = "Weather data unavailable.";
    }

}

// Calls each function, getWeather automatically, and getDailyQuote by a button
getDailyQuote();
getWeather();
quoteButton.addEventListener("click", getDailyQuote);