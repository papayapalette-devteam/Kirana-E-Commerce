import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./i18n"; 
import { LocalizationProvider } from "./context/LocalizationContext"
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';




// For Bootstrap JS features like carousel controls, ensure Bootstrap JS and its dependencies are included. With React, you might need react-bootstrap or manually add Bootstrap JS.



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    

 <LocalizationProvider>
      <LocationProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </LocationProvider>
    </LocalizationProvider>
 
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();


