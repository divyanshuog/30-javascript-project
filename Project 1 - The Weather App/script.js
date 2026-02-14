const myBtn = document.querySelector(".myBtn");
const myInput = document.querySelector(".myInput");
const cityName = document.querySelector(".city");
const deg = document.querySelector(".deg");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind");
const img = document.querySelector(".img");
const crossBtn = document.querySelector(".crossBtn");
const weatherCard = document.querySelector(".weather");

const apiKey = "e2c5e3d6976c3ab079a8ad989bb23646";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        weatherCard.style.display = "none";
    }
    else{
        var data = await response.json();
    cityName.innerHTML = data.name;
    deg.innerHTML = Math.floor(data.main.temp) + "°C";
    humidity.innerHTML = data.main.humidity + "%";
    windSpeed.innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "clear"){
        img.src = "Image/clear.png";
    }
    else if(data.weather[0].main == "drizzle"){
        img.src = "Image/drizzle.png";
    }
    else if(data.weather[0].main == "mist" || "fog"){
        img.src = "Image/mist.png";
    }
    else if(data.weather[0].main == "rain"){
        img.src = "Image/rain.png";
    }
    else{img.src = "Image/snow.png"};

    weatherCard.style.display = "block"
    document.querySelector(".error").style.display = "none";
    };
};

myBtn.addEventListener("click",()=> {
    checkWeather(myInput.value);
});

crossBtn.addEventListener("click",()=> {
    myInput.value = "";
    document.querySelector(".error").style.display = "none";
    weatherCard.style.display = "none";
});



