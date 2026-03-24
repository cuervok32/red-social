import React from 'react';
import Navbar from './components/Navbar/Navbar';
import LeftColumn from './components/LeftColumn/LeftColumn';
import MiddleColumn from './components/MiddleColumn/MiddleColumn';
import RightColumn from './components/RightColumn/RightColumn';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="app__container">
        <div className="app__grid">
          <LeftColumn />
          <MiddleColumn />
          <RightColumn />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;