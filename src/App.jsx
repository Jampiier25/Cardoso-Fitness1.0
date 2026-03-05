import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Diet from "./pages/Diet/Diet";
import FullBody from "./pages/Fullbody/FullBody";
import CardioIntenso from "./pages/cardioIntenso/CardioIntenso";
import Books from "./pages/Books/Books";
import ContactInfo from "./pages/ContactInfo/ContactInfo";

import "./App.css";

import Reels from "./pages/Reels/Reels";

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Diet" element={<Diet />} />
          {/* Rutas dinámicas para los planes */}
          <Route path="/Diet/:planId" element={<Diet />} />

          <Route path="/contactInfo" element={<ContactInfo />} />
          <Route path="/fullbody" element={<FullBody />} />
          <Route path="/cardiointenso" element={<CardioIntenso />} />
          <Route path="/books" element={<Books />} />
          <Route path="/reels" element={<Reels />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;