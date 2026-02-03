const cityInput=document.getElementById("cityInput");
const button=document.getElementById("checkWeatherBtn");
const weatherResult=document.getElementById("WeatherResult");

// Weatther Data
const weatherData={
    mogadishu:{
        temperature:30,
        condition:"Sunny",
        humidity:65
    },
    hargeisa:{
        temperature:22,
        condition:"Cloudy",
        humidity:70

    },
    kismayo:{
        temperature:24,
        condition:"Rainy",
        humidity:75



    },
    jowhar:{
        temperature:38,
        condition:"windy",
        humidity:60


    },

     biadoa:{
        temperature:20,
        condition:"Mildy & Sunny",
        humidity:60
     },
     garowe:{
        temperature:34,
        condition:"Hot",
        humidity:50
     },
   };

button.addEventListener("click", showWeather);
function showWeather(){
    const city=cityInput.value.trim().toLowerCase();

    // input validation
    if(city===""){
        weatherResult.innerHTML="<p style='color:green'> please enter a city name</p>";
        return;
    }
    // check if city exists in object
    if(!weatherData[city]){
        weatherResult.innerHTML="<p style='color:red'>City not found in database.</p>"
        return
    }

    const data=weatherData[city];

    weatherResult.innerHTML=`
    <h3>${city.toUpperCase()}</h3>
    <p> 🌡 Temperature: ${data.temperature}C</p>
    <p> ☁ Condition :${data.condition}</p>
    <p> 💧 Humidity: ${data.humidity}%<p/>
    
    
    `;
}
