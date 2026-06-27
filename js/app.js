
const themeBtn = document.getElementById("themeBtn");
const currentLocationBtn = document.getElementById("currentLocation");
const loader = document.getElementById("loader");
const apiKey = "2bbd98fcc8dd0604189012072938bf4f";

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const icon = document.getElementById("icon");

const search = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

async function getWeather(cityName){
    loader.style.display = "flex";

    try{

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        

        if(!response.ok){

            throw new Error("City not found");

        }

        const data = await response.json();

        city.innerText = data.name;

        temp.innerText = Math.round(data.main.temp) + "°C";

        const weatherCondition = data.weather[0].main;

        condition.innerText = weatherCondition;
        
        document.body.classList.remove(
            "sunny",
            "cloudy",
            "rain",
            "snow",
            "night"
        );

        switch(weatherCondition){

            case "Clear":
                document.body.classList.add("sunny");
                break;

            case "Clouds":
                document.body.classList.add("cloudy");
                break;

            case "Rain":
            case "Drizzle":
            case "Thunderstorm":
                document.body.classList.add("rain");
                break;

            case "Snow":
                document.body.classList.add("snow");
                break;

            default:
                document.body.classList.add("night");
        }

        humidity.innerText = data.main.humidity + "%";

        wind.innerText = data.wind.speed + " km/h";

        pressure.innerText = data.main.pressure + " hPa";

        icon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    }

    catch(error){

        showToast(error.message);

    }

    finally{

        loader.style.display = "none";

    }

}

searchBtn.addEventListener("click",()=>{

    const cityName = search.value.trim();

    if(cityName !== ""){

        getWeather(cityName);

    }

});

search.addEventListener("keypress",(event)=>{

    if(event.key==="Enter"){

        searchBtn.click();

    }

});

async function getWeatherByCoordinates(lat, lon){

    loader.style.display = "flex";

    try{

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        city.innerText = data.name;
        temp.innerText = Math.round(data.main.temp) + "°C";

        const weatherCondition = data.weather[0].main;
        condition.innerText = weatherCondition;

        document.body.classList.remove(
            "sunny",
            "cloudy",
            "rain",
            "snow",
            "night"
        );

        switch(weatherCondition){

            case "Clear":
                document.body.classList.add("sunny");
                break;

            case "Clouds":
                document.body.classList.add("cloudy");
                break;

            case "Rain":
            case "Drizzle":
            case "Thunderstorm":
                document.body.classList.add("rain");
                break;

            case "Snow":
                document.body.classList.add("snow");
                break;

            default:
                document.body.classList.add("night");
        }

        humidity.innerText = data.main.humidity + "%";
        wind.innerText = data.wind.speed + " km/h";
        pressure.innerText = data.main.pressure + " hPa";

        icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    } finally{
        loader.style.display = "none";
    }
}

getWeather("Chennai");

currentLocationBtn.addEventListener("click", () => {

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition((position) => {

            getWeatherByCoordinates(
                position.coords.latitude,
                position.coords.longitude
            );

        });

    } else {

        alert("Geolocation is not supported by your browser.");

    }

});

function loadTheme(){

    const theme =
        localStorage.getItem("theme");

    if(theme==="dark"){

        document.body.classList.add("dark");

        themeBtn.innerHTML="☀";

    }

}

themeBtn.onclick=()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML="☀";

    }

    else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML="🌙";

    }

}

loadTheme();

const dateTime = document.getElementById("dateTime");

function updateDateTime(){

    const now = new Date();

    dateTime.innerHTML = now.toLocaleString("en-IN",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric",
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    });

}

setInterval(updateDateTime,1000);

updateDateTime();

const toast = document.getElementById("toast");

function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{
        toast.classList.remove("show");
    },3000);

}

const card = document.querySelector(".card");

card.animate(
[
    {opacity:0,transform:"translateY(40px)"},
    {opacity:1,transform:"translateY(0)"}
],
{
    duration:600
});

searchBtn.innerHTML =
'<i class="fa-solid fa-spinner fa-spin"></i>';

searchBtn.innerHTML =
'<i class="fa-solid fa-magnifying-glass"></i>';