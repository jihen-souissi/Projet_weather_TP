import React from "react";
import { useState } from "react";
import '../styles/search.css';
export default function Search(){
    const [searchQuery,setSearchQuery]= useState("");
        const handleSearch=(e)=>{
            e.preventDefault();
    }
    return(
        <div className="search-container">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Entrez une ville" className="search-input" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)}/>
                <button type="submit" className="search-button">OK</button>
            </form>
        </div>
    )
}