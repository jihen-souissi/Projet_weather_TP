import React from "react";
import WeatherCard from "./WeatherCard";
import '../styles/card.css'
export default function Home(){
    const weather=[{city:"Sousse",temperature:"45°C",icon:"./images/some_sun.png"},
        {city:"Tunis",temperature:"23°C",icon:"./images/some_rain.png"},
        {city:"Bizerte",temperature:"21°C",icon:"./images/some_clouds.png"}
    ];
    return(
        <div>
            <div>{weather.map((w,i)=>(<WeatherCard key={i} city={w.city} temperature={w.temperature} icon={w.icon} />))}</div>
        </div>
    );
}