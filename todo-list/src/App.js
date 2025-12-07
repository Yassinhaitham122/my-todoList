import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import HomePage from "./Pages/homePage";
import AboutPage from "./Pages/AboutPage";
import TodoContainer from "./components/todocontainer";



function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
        
        </Route>
      </Routes>
   
  );
}

export default App;
