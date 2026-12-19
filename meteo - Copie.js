// const ApiKey ="Yur Api Key";
const ApiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const  searchBox = document.querySelector(".search input");
const  searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(ApiUrl + city + `&appid=${ApiKey}`);


    //.status=> si la requete a reussi ou pas
    if(response.status === 404){
        document.querySelector(".error").style.display ="block";
        document.querySelector(".weather").style.display ="none";
    }else{
        var Data = await response.json();

    // console.log(Data);

    document.querySelector(".city").innerHTML = Data.name;
    document.querySelector(".temp").innerHTML = Math.round(Data.main.temp ) + `°C`;
    document.querySelector(".humidity").innerHTML = Data.main.humidity + `%`;
    document.querySelector(".wind").innerHTML = Data.wind.speed + `Km/h`;



    if(Data.weather[0].main === "Clouds"){
        weatherIcon.src ="images/clouds.png";//.src => updates source
    }else if(Data.weather[0].main === "Clear"){
        weatherIcon.src ="images/clear.png";
    }else if(Data.weather[0].main === "Drizzle"){
        weatherIcon.src ="images/drizzle.png";
    }else if(Data.weather[0].main === "Mist"){
        weatherIcon.src ="images/mist.png";
    }else if(Data.weather[0].main === "Rain"){
        weatherIcon.src ="images/rain.png";
    }else if(Data.weather[0].main === "Snow"){
        weatherIcon.src ="images/snow.png";
    }

    document.querySelector(".weather").style.display ="block";
    document.querySelector(".error").style.display = "none";
    }


}


searchBtn.addEventListener("click", () =>{
    checkWeather(searchBox.value);
});

