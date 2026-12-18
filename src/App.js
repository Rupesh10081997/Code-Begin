import './App.css';
import React, { useState } from 'react';

import Employee from './Component/Employee';
import Navbar from './Component/Navbar';
import Textform from './Component/Textform';
import Alert from './Component/Alert';
import About from './Component/About';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {

  const [alert, setAlert] = useState(null);
  const [mode, setMode] = useState('dark');

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      showAlert("Dark mode has been enabled", "success");
      document.title = 'TextUtils - Dark Mode';
    } else {
      setMode('light');
      showAlert("Light mode has been enabled", "success");
      document.title = 'TextUtils - Light Mode';
    }
  };

  return (
    <Router>
      <div>
        <Navbar mode={mode} toggleMode={toggleMode} />

        <Alert alert={alert} />

        <Routes>
          <Route
            path="/"
            element={<Textform showAlert={showAlert} />}
          />

          <Route
            path="/employee"
            element={<Employee />}
          />

          <Route path="/About" element={<About />} />
          </Routes>

      </div>
    </Router>
  );
}

export default App;