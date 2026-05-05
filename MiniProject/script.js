async function getWeather() {
  const city = document.getElementById("city").value;
  const loadingEl = document.getElementById("loading");
  const weatherBox = document.getElementById("weather-box");
  const conditionEl = document.getElementById("condition");

  // show loading state
  loadingEl.classList.remove("hidden");
  weatherBox.classList.add("hidden");
  conditionEl.innerText = "";

  function getWeatherCondition(code) {
  if (code === 0) return "☀️ Sunny";
  if (code === 1 || code === 2) return "🌤️ Partly Cloudy";
  if (code === 3) return "☁️ Cloudy";
  if (code >= 45 && code <= 48) return "🌫️ Foggy";
  if (code >= 51 && code <= 67) return "🌦️ Drizzle";
  if (code >= 71 && code <= 77) return "❄️ Snowy";
  if (code >= 80 && code <= 82) return "🌧️ Rainy";
  if (code >= 95) return "⛈️ Thunderstorm";
  return "🌍 Unknown";
}

  try {
    // Step 1: Get latitude & longitude
    const geoRes = await fetch(
  `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
);
    const geoData = await geoRes.json();

    if (!geoData.results) {
      loadingEl.classList.add("hidden");
      // show user-friendly message in results area
      weatherBox.classList.remove("hidden");
      document.getElementById("city-name").innerText = city;
      document.getElementById("temp").innerText = "";
      document.getElementById("wind").innerText = "";
      document.getElementById("time").innerText = "";
      conditionEl.innerText = "Oops City Not Found!!!";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Get weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

  const weather = weatherData.current_weather;

// Get condition
const condition = getWeatherCondition(weather.weathercode);

// Display data
  // hide loading and display result
  loadingEl.classList.add("hidden");
  weatherBox.classList.remove("hidden");
document.getElementById("city-name").innerText = `${name}, ${country}`;
document.getElementById("temp").innerText = `🌡️ Temp: ${weather.temperature}°C`;
document.getElementById("wind").innerText = `💨 Wind: ${weather.windspeed} km/h`;
  // display current time in India timezone (Asia/Kolkata)
  try {
    const now = new Date();
    const indiaOptions = {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    };
    const indiaTime = new Intl.DateTimeFormat("en-IN", indiaOptions).format(now);
    document.getElementById("time").innerText = `🕒 Time (India): ${indiaTime}`;
  } catch (e) {
    document.getElementById("time").innerText = `🕒 Time: ${new Date().toString()}`;
  }
document.getElementById("condition").innerText = `🌈 Condition: ${condition}`;

  } catch (error) {
    console.log(error);
    loadingEl.classList.add("hidden");
    alert("Error fetching weather");
  }
}