// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById('root')).render(

    <Auth0Provider
        domain="dev-xjur2j0056q3risy.us.auth0.com"
        clientId="9hrJUM6Y3SRGNBpWr5awQGj1lK6KxF1s"
        authorizationParams={{ redirect_uri: window.location.origin }}
    >
        <App />

    </Auth0Provider>
)
