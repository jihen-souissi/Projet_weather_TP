import React from "react"
export default function Login(){
    return(
        <div>
            <h1>Page d'authentification</h1>
            <form action="">
                <input type='email' placeholder='Tappez votre email'/>
                <input type='password' placeholder='Tappez votre mot de passe'/>
                <button type='submit'>Se Connecter</button>

            </form>
        </div>
    )
}