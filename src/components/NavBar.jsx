import { Link,NavLink } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '../styles/navBar.css';
export default function NavBar(){
    return(
        <nav className="navbar">
            <ul className="nav-links">
                <li>
                    <NavLink
                    to="/"
                    className={({isActive}) =>(isActive ? 'active':'')}>Accueil</NavLink>
                </li>
            <li>
            <NavLink to="/Weather" className={({isActive}) =>(isActive ? 'active' : '')}>Météo</NavLink>
            </li>
            <li>
            <NavLink to="/About" className={({isActive}) =>(isActive ? 'active' : '')}>A propos</NavLink>
            </li>
            <li>
            <NavLink to="/Login" className={({isActive}) =>(isActive ? 'active' : '')}>S'authentifier</NavLink>
            </li>
            </ul>
        </nav>
    )
}