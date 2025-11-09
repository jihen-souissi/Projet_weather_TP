import React from 'react';
import Header from './components/Header';
import NavBar from './components/NavBar';
import Home from './components/Home';
import Weather from './components/Weather';
import About from './components/About';
import Login from './components/Login';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className='app'>
        <Header />
        <NavBar />
        <main>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/weather' element={<Weather />} />
            <Route path='/about' element={<About />} />
            <Route path='/login' element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
