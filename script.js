
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    weatherInfo.innerHTML = "<p>⚠️ Please enter a city name!</p>";
    return;
  }
  getWeather(city);
});

async function getWeather(city) {
          const apiKey = "5a2fbcffca2dccee20ef887dc5e04d84";
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      weatherInfo.innerHTML = "<p>❌ City not found!</p>";
      return;
    }

    const { name, main, weather } = data;
    const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

    weatherInfo.innerHTML = `
      <h2>${name}</h2>
      <img src="${icon}" alt="${weather[0].description}" />
      <p>${weather[0].main} - ${weather[0].description}</p>
      <p>🌡 Temperature: ${main.temp}°C</p>
      <p>💧 Humidity: ${main.humidity}%</p>
      <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherInfo.innerHTML = "<p>⚠️ Error fetching data!</p>";
    console.error(error);
  }
}
