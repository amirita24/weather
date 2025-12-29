const apiKey = "PASTE_YOUR_API_KEY_HERE";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const result = document.getElementById("weatherResult");

    loading.innerText = "Loading...";
    error.innerText = "";
    result.innerHTML = "";

    if (city === "") {
        loading.innerText = "";
        error.innerText = "Please enter a city name";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => {
            if (response.status === 404) {
                throw new Error("City not found");
            }
            if (response.status === 401) {
                throw new Error("Invalid API key");
            }
            return response.json();
        })
        .then(data => {
            loading.innerText = "";
            result.innerHTML = `
                <h3>${data.name}</h3>
                <p>Temperature: ${data.main.temp} °C</p>
                <p>Weather: ${data.weather[0].description}</p>
            `;
        })
        .catch(err => {
            loading.innerText = "";
            error.innerText = err.message;
        });
}

