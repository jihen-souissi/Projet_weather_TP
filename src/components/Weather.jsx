import React from "react";
import '../styles/weather.css'
import WeatherCard from "./WeatherCard";
import Search from "./Search";
const weatherData =[
    {city: 'Tunis' , temperature:18, icon: '/images/some_clouds.png'},
    {city: 'Bizerte' , temperature:22, icon: '/images/some_sun.png'},
    {city: 'Sousse' , temperature:25, icon: '/images/some_sun.png'},
    {city: 'Gafsa' , temperature:16, icon: '/images/some_rain.png'},
]
export default function Weather(){
    return(
        <div>
            <Search/>
          <div className="weather-container">
            {weatherData.map((item, index)=>(
                <WeatherCard
                   key={index}
                   city={item.city}
                   temperature={item.temperature}
                   icon={item.icon}
                />
            ))}
          </div>
        </div>
    )
}