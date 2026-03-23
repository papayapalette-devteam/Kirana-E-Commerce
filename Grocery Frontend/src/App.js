import React from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";


import { Toaster } from "./UI/toaster";
import HomePage from "./Pages/home";




function App() {
  return (

    <>
    
   <Toaster/>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
    
  
    

  

      </Routes>
   
      
        
    </BrowserRouter>
</>
   
  );
}

export default App;
