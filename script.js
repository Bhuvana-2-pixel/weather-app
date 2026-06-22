const apiKey = "095bb3a0dc9a0d568403de0471456d59"

const recentList = document.getElementById("recentList");

loadRecent();

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  const error = document.getElementById("error");

  error.textContent = "";

  if (!city) {
    error.textContent = "Please enter a city name";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    console.log(data);

    if (response.status !== 200) {
      error.textContent = data.message || "City not found";
      return;
    }

    document
      .getElementById("weather")
      .classList.remove("hidden");

    document.getElementById("city").textContent =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").textContent =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("condition").textContent =
      data.weather[0].description;

    document.getElementById("humidity").textContent =
      `${data.main.humidity}%`;

    document.getElementById("wind").textContent =
      `${data.wind.speed} m/s`;

    document.getElementById("feels").textContent =
      `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("time").textContent =
      new Date().toLocaleString();

    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    saveRecent(city);
  } catch (err) {
    console.error(err);
    error.textContent = "Unable to fetch weather";
  }
}

function saveRecent(city) {
  let cities =
    JSON.parse(localStorage.getItem("cities")) || [];

  if (!cities.includes(city)) {
    cities.unshift(city);

    if (cities.length > 5) {
      cities.pop();
    }

    localStorage.setItem(
      "cities",
      JSON.stringify(cities)
    );
  }

  loadRecent();
}

function loadRecent() {
  let cities =
    JSON.parse(localStorage.getItem("cities")) || [];

  recentList.innerHTML = "";

  cities.forEach((city) => {
    const li = document.createElement("li");

    li.textContent = city;

    recentList.appendChild(li);
  });
}