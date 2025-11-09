import React, { useState } from "react";
import "../styles/header.css";
import '../styles/search.css';

export default function Header({name}){

    const [isDarkMode,SetDarkMode]=useState(false);
    const toggleStyle=()=>{SetDarkMode(prev=>!prev);};
    const currentDate = new Date().toLocaleDateString('fr-FR', {
       day: '2-digit' ,
       month:'2-digit',
       year:'numeric'
    })

    return(
        <div style={{backgroundColor:isDarkMode? 'black' : 'white', color: isDarkMode? 'White' : 'Black'

        }}>
            <h1 className="header-title"> 🌞My weather APP</h1>
            <h2 className="header-date" >{currentDate}</h2>
            <button onClick={toggleStyle} className="search-button" style={{
                padding: '5px-10px',
                backgroundColor: isDarkMode? 'black' :'white',
                color: isDarkMode? '#e0e0e0' : '#007bff',
                cursor:'pointer',
                margin:'5px'
            }}> Changer le Style </button>
            <br/>
        </div>
    );

}

