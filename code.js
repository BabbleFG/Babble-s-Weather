document.getElementById("fetchWeatherButton").addEventListener('click', () => {
    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");
    const apiKey = "7dd0a1f7bf054cc990c053e3f48bfc25"; 

    if (!city) {
        resultDiv.innerHTML = `<p style="color: red;">Please enter a city name.</p>`;
        return;
    }

    // Fetch current weather from Weatherbit.io
    fetch(`https://api.weatherbit.io/v2.0/current?city=${city}&key=${apiKey}&units=M`)
        .then(response => {
            if (!response.ok) throw new Error("City not found or API error");
            return response.json();
        })
        .then(data => {
            const weather = data.data[0]; // Weatherbit returns an array in "data"
            const celsius = weather.temp;
            const fahrenheit = (celsius * 9/5) + 32;

            resultDiv.innerHTML = `
                <h3>Weather in ${weather.city_name}</h3>
                <p>Temperature: ${celsius} °C (${fahrenheit.toFixed(1)} °F)</p>
                <p>Wind: ${weather.wind_spd} m/s</p>
                <p>Description: ${weather.weather.description}</p>
            `;
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            resultDiv.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        });
});
