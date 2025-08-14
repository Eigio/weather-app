const input = document.querySelector(".input-box");
const searchBtn = document.querySelector(".search-btn");
const degrees = document.querySelector(".degrees");
const cityName = document.querySelector(".city-name");
const apiKey = "S7D92H7XC28UPLP6BDXJ2E9GP";

// searchBtn.addEventListener('click',() => {
//     if(input.value == ""){
//         cityName.textContent = "please enter a city name"
//     }else{
//         cityName.textContent = input.value
//     }
//     input.value = ''
    
// })

fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London/2025-08-14?unitGroup=metric&key=S7D92H7XC28UPLP6BDXJ2E9GP&include=days")
    .then(response => response.json())
    .then(data => console.log(data.days[0].temp))
    .catch(error => console.error(error));