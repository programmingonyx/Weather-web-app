console.log('Hello World!');
const apiKey = '7e94f142f23565c81df59a221c97040c'
const apiURL = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q='
const search = document.querySelector('.search')
const searchBtn = document.querySelector('.searchBtn')
const errorMsg = document.querySelector('.error')
let weatherImg = document.querySelector('.weather-img')

searchBtn.addEventListener('click',()=>{
  checkWeather(search.value)
}
)

async function checkWeather(city) {
  const response = await fetch(apiURL +city+ `&appid=${apiKey}`)
    if (response.status == 404) {
    errorMsg.style.display = 'block';
    document.querySelector('.weather').style.display = 'none'
  }
  else {
    errorMsg.style.display ='none'
    document.querySelector('.weather').style.display = 'block'
  }
  var data = await response.json()
  document.querySelector('.city').innerHTML = data.name
  document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°C'
  document.querySelector('.humidity').innerHTML = data.main.humidity + '%'
  document.querySelector('.wind').innerHTML = data.wind.speed + 'km/hr'
  
  const temp = data.main.temp;
  if (temp <= 15) {
  weatherImg.src = '/cold.png'; 
}
else if (temp > 15 && temp <= 25) {
  weatherImg.src = '/cloud.png';
}
else if (temp > 25 && temp <= 32) {
  weatherImg.src = '/sun.png';
}
else if (temp > 32 && temp <= 40) {
  weatherImg.src = '/cloud-with-thunder.png';
}
else {
  weatherImg.src = '/fire.png';
}
  console.log(data)
}