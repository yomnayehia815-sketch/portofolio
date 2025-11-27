let apiUrl = "https://api.weatherapi.com/v1/current.json?key=ce447e00087b448eacb110823251209&q=cairo&aqi=no"
let btn = document.querySelector(".search")
let searchInput = document.querySelector(".search-input")

function getWeather(city) {
    return new Promise ((resolve , reject) => {
        let xhr = new XMLHttpRequest
        xhr.open("GET" , `https://api.weatherapi.com/v1/current.json?key=ce447e00087b448eacb110823251209&q=${city}=&aqi=no`)
        xhr.onload = () => {
            if(xhr.status == 200){
                resolve(xhr.response)
            }else{
                reject()
            }
        }
        xhr.send()
    })
}
btn.onclick = () => {
    let city = searchInput.value
    let pr =getWeather(city)
    pr.then((data) => {
        data = JSON.parse(data)
        document.querySelector(".country").textContent = data.location.name
        document.querySelector(".city").textContent = data.location.country
        document.querySelector(".temp").textContent = data.current.temp_c + " °C"
        document.querySelector(".condition").textContent = data.current.condition.text
        document.querySelector(".wind").textContent = data.current.wind_kph + " Km/h"
        document.querySelector(".humidity").textContent = data.current.humidity + " %"
        document.querySelector(".preasure").textContent = data.current.pressure_mb + " mb"
        document.querySelector(".visability").textContent = data.current.vis_km + " km"
    })
}