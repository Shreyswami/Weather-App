 const apiKey = "72564593e3561c144397e0cf0219c1c6";
  const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const srchbox=document.querySelector(".srch input");
const srchbtn=document.querySelector(".srch button");
const we=document.querySelector(".wthricn");
async function checkWeather(city){

const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
var data = await response.json();

console.log(data);

document.querySelector(".city").innerHTML = data.name;

document.querySelector(".tmp").innerHTML = Math.round(data.main.temp) + "°c";

document.querySelector(".humidity").innerHTML = data.main.humidity + "%";

document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
if(data.weather[0].main=="Clouds"){
  we.src="images/clouds.png";
}
else if(data.weather[0].main=="Rain"){
  we.src="images/rain.png";
}
else if(data.weather[0].main=="Clear"){
  we.src="images/clear.png";
}
else if(data.weather[0].main=="Mist"){
  we.src="images/mist.png";
}
else if(data.weather[0].main=="Drizzle"){
  we.src="images/drizzle.png";}
}


srchbtn.addEventListener("click",()=>{
  checkWeather(srchbox.value); 
})