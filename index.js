// console.log("js loaded ✅");

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const weatherIcon = document.getElementById("weatherIcon");
const tempValue = document.getElementById("tempValue");
const weatherDesc = document.getElementById("weatherDesc");
const humidityValue = document.getElementById("humidityValue");
const windValue = document.getElementById("windValue");
const message = document.getElementById("message");

// console.log(cityInput, searchBtn);
// console.log(cityName, countryName);

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();

  if (city === "") {
    alert("please enter a city name");
    return;
  }
  getWeather(city);

  console.log("search clicked✅");
  console.log("city typed:", cityInput.value);
});

const apiKey = "55ce576dce2c52e847b3022c246f77ee";

async function getWeather(city) {
  message.textContent = "Loading...";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      message.textContent = "city not found💔";
      return;
    }
    message.textContent = "";
    updateUI(data);
  } catch (error) {
    message.textContent = "Network error, try again";
  }
}

function updateUI(data) {
  cityName.textContent = data.name;
  countryName.textContent = data.sys.country;

  tempValue.textContent = Math.round(data.main.temp) + "°C";
  weatherDesc.textContent = data.weather[0].description;

  humidityValue.textContent = data.main.humidity + "%";
  windValue.textContent = Math.round(data.wind.speed) + "km/h";

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.style.display = "block";
}
