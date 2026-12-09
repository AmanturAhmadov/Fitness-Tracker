const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("quote-author");
const quoteButton = document.getElementById("new-quote-btn");

const weatherTemp = document.getElementById("weather-temp");
const weatherStatus = document.getElementById("weather-status");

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

async function getWeather(){

    try{

        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=37.77&longitude=-122.41&current=temperature_2m");
        const data = await response.json();
        const temp = data.current.temperature_2m;
        weatherTemp.textContent = `${temp} °C`;
        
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

getDailyQuote();
getWeather();
quoteButton.addEventListener("click", getDailyQuote);