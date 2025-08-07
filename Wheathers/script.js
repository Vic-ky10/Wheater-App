// let weather = {
//     "apiKey" : "0f708e24e27b1373c434c2cc71140fca"
// }
const apiKey = "0f708e24e27b1373c434c2cc71140fca";

const searchBtn = document.querySelector(".but1");
const searchBar = document.querySelector(".searchbar");
const cityElem = document.querySelector(".city");
const tempElem = document.querySelector(".temp h2");
const descriptionElem = document.querySelector(".description");
const humidityElem = document.querySelector(".humidity");
const windElem = document.querySelector(".wind");
const iconElem = document.querySelector(".icon");

searchBtn.addEventListener("click", () => {
  const city = searchBar.value.trim();
  if (city) {
    getCoordinates(city);
  }
});

// STEP 1: Get latitude and longitude using Geocoding API
async function getCoordinates(city) {
  const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;
  const response = await fetch(geoUrl);
  const data = await response.json();

  if (data.length === 0) {
    alert("City not found!");
    return;
  }

  const { lat, lon, name, state, country } = data[0];
  getWeather(lat, lon, name, state, country);
}

// STEP 2: Get weather data using lat/lon
async function getWeather(lat, lon, name, state, country) {
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  const response = await fetch(weatherUrl);
  const data = await response.json();

  updateWeather(data, name, state, country);
}

// STEP 3: Update the UI
function updateWeather(data, name, state, country) {
  cityElem.textContent = `Weather in ${name}, ${state || ""} ${country}`;
  tempElem.innerHTML = `${Math.round(data.main.temp)}&#176;C`;
  descriptionElem.textContent = data.weather[0].description;
  humidityElem.textContent = `Humidity: ${data.main.humidity}%`;
  windElem.textContent = `Wind speed: ${data.wind.speed} km/h`;
  iconElem.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}
