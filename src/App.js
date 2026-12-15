import './App.css';
import Employee from './Component/Employee';
import Navbar from './Component/Navbar';
import Textform from './Component/Textform';
import React, { useState } from 'react';
import Alert from './Component/Alert';

function App() {
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      // document.body.style.backgroundColor = '#042743';
    } else {
      setMode('light');
      // document.body.style.backgroundColor = 'white';
    }
  };
  const [mode, setMode] = useState('dark'); // State to manage the mode (light/dark)
  return (
      <div>
        <Navbar mode={mode} toggleMode={toggleMode} />
        <Alert />
        <Textform/>
        <Employee />
      </div>
  );
}

export default App;
