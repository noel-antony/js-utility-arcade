const cityInput = document.getElementById("cityInput");
const weatherForm = document.getElementById("weatherForm");
const card = document.getElementById("card");
const cityDisplay = document.getElementById("cityDisplay");
const tempDisplay = document.getElementById("tempDisplay");
const humidityDisplay = document.getElementById("humidityDisplay");
const descDisplay = document.getElementById("descDisplay");
const weatherEmoji = document.getElementById("weatherEmoji");
const errorDisplay = document.getElementById("errorDisplay");

const apiKey = "c56d002f45234437f0e11fd8a32d8fb2";

weatherForm.addEventListener("submit", event => {
    event.preventDefault();
    fetchWeather();
});

async function fetchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        displayError("Please enter a city!");
        return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok)
            throw new Error("City not found");

        const data = await response.json();

        errorDisplay.style.display = "none"; 
        card.style.display = "flex";
        card.className = "card"; 
        card.classList.add(getTempTheme(data.main.temp));

        cityDisplay.textContent = data.name;
        tempDisplay.textContent = `${Math.round(data.main.temp)}°C`;
        humidityDisplay.textContent = `Humidity: ${data.main.humidity}%`;
        descDisplay.textContent = data.weather[0].description;
        weatherEmoji.textContent = getWeatherEmoji(data.weather[0].id);
    }
    catch (error) {
        displayError(error.message);
    }
}

function displayError(message) {
    card.style.display = "flex";
    errorDisplay.style.display = "block";
    errorDisplay.textContent = message;
    cityDisplay.textContent = "";
    tempDisplay.textContent = "";
    humidityDisplay.textContent = "";
    descDisplay.textContent = "";
    weatherEmoji.textContent = "";
}

function getWeatherEmoji(weatherId) {
    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌧️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId > 800 && weatherId <= 804):
            return "☁️";
        default:
            return "❓";
    }
}

function getTempTheme(temp) {
    if (temp < -20) return "deep-freeze";
    if (temp >= -20 && temp < -10) return "polar"; 
    if (temp >= -10 && temp < 0) return "freezing";
    if (temp >= 0 && temp < 7) return "chilly";
    if (temp >= 7 && temp < 15) return "cool";
    if (temp >= 15 && temp < 22) return "mild"; 
    if (temp >= 22 && temp < 28) return "warm";
    if (temp >= 28 && temp < 35) return "hot";
    if (temp >= 35 && temp < 42) return "very-hot";
    return "scorching";                            
}