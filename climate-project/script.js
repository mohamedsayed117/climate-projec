// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// تحميل الثيم المخزن مسبقًا
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.classList.add(currentTheme);
    themeToggle.textContent = currentTheme === 'dark' ? '🌞' : '🌙';
} else {
    body.classList.add('light'); // افتراضي
    themeToggle.textContent = '🌙';
}

// تبديل الثيم عند الضغط على الزر
themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light')) {
        body.classList.replace('light', 'dark');
        themeToggle.textContent = '🌞';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.replace('dark', 'light');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});
// ===============================
async function getWeather(){
  try {
    const city = document.getElementById("cityInput").value;
    const apiKey = "336e50e6c637f88fc543926880fc5b0b";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if(data.cod === 200){
      document.getElementById("weatherResult").innerHTML = `
        <h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
      `;
    } else {
      document.getElementById("weatherResult").innerHTML = `<p>City not found! ❌</p>`;
    }
  } catch(err) {
    document.getElementById("weatherResult").innerHTML = `<p>Error fetching weather! ⚠️</p>`;
    console.error(err);
  }
}