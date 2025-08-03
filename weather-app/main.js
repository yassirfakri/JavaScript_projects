const apiKey = "547617315bab899c582cc253fcc69668";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric"; 
const weatherConditions = ['clear', 'clouds', 'drizzle', 'rain', 'mist', 'snow'];

async function checkWeather(cityName) {
    try {
        const response = await fetch(apiUrl + `&appid=${apiKey}&q=${cityName}`);
        const data = await response.json();
        if (!response.ok) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
            throw new Error("HTTP error! Status: " + response.status)
        }
        const city = document.querySelector(".city");
        const temprerature = document.querySelector(".temp");
        const windSpeed = document.querySelector(".wind");
        const humidity = document.querySelector(".humidity");
        const weatherIcon = document.querySelector(".weather-icon");
        city.textContent = data.name;
        temprerature.textContent = `${Math.round(data.main.temp)}°C`;
        windSpeed.textContent = `${Math.round(data.wind.speed)} km/h`;
        humidity.textContent = `${Math.round(data.main.humidity)}%`;
        weatherDescription = data.weather['0'].main.toLowerCase();
        if (weatherConditions.includes(weatherDescription)) {
            weatherIcon.src= `images/${weatherDescription}.png`;
        }
        document.querySelector(".error").style.display = "none";
        document.querySelector(".weather").style.display = "block";
    } catch (err) {
        console.error(err);
    }
    
}

const searchButton = document.querySelector(".search button");
const cityInput = document.querySelector(".search input");
searchButton.addEventListener("click", () => {
    if (cityInput.value !== "") {
         checkWeather(cityInput.value);
         cityInput.value = "";
    }
})

