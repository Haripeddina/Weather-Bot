const apiKey = '033f19189a8ab629d8ac47ab098e86ef';
async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod !== 200) {
      document.getElementById('weatherResult').innerHTML = `<p>${data.message}</p>`;
      return;
    }
    const weatherHTML = `<h2>${data.name}, ${data.sys.country}</h2>
                         <p>Temperature: ${data.main.temp}°C</p>
                         <p>Weather: ${data.weather[0].description}</p>
                         <p>Humidity: ${data.main.humidity}%</p> `;
    document.getElementById('weatherResult').innerHTML = weatherHTML;
    }
    catch (error) {
    document.getElementById('weatherResult').innerHTML = '<p>Error fetching weather data.</p>';
    }
}
