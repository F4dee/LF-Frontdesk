import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Enrollment from './components/Enrollment';
import Documents from './components/Documents';
import Career from './components/Career';
import MentalHealth from './components/MentalHealth';
import About from './components/About';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/enrollment" element={<Enrollment />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/career" element={<Career />} />
          <Route path="/mental-health" element={<MentalHealth />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

