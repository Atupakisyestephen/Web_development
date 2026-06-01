async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "331e18c9ae546963c04a0b083f507ea5";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (data.cod === "404") {
            document.getElementById("weatherResult").innerHTML =
                "City not found!";
            return;
        }

        const temperature = data.main.temp;

        const condition = data.weather[0].description;

        const result = `
            <h2>${data.name}</h2>
            <p>Temperature: ${temperature} °C</p>
            <p>Condition: ${condition}</p>
        `;

        document.getElementById("weatherResult").innerHTML = result;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
            "Error fetching weather data";

        console.log(error);
    }
}