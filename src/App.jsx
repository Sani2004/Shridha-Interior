import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import ServiceDetail from './components/ServiceDetail'
import Footer from './components/Footer'
import './App.css'

// Home Page Component (combines Hero + About + Services)
const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
    </>
  );
};

// Services Only Page
const ServicesPage = () => {
  return (
    <Services />
  );
};

function App() {
  return (
    <div className="App">
      {/* Navbar stays on all pages */}
      <Navbar />
      
      {/* Main content area */}
      <main className="main-content">
        <Routes>
          {/* Home page shows Hero + About + Services with video background */}
          <Route path="/" element={<HomePage />} />
          
          {/* Services page shows only Services component */}
          <Route path="/services" element={<ServicesPage />} />
          
          {/* Individual service detail pages */}
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          
          {/* Add other routes as needed */}
        </Routes>
      </main>
      
      {/* Footer stays on all pages */}
      <Footer />
    </div>
  )
}

export default App
