// Outfit Recommender Project
// App JavaScript source code
//
// Author: Kyle Hong
// Version: 1.0
//
import './App.css';
import Header from './Header.js';
import { useState } from 'react';

function App() {
// MVC: model starts
  const [exampleText, setExampleText] = useState("");
// MVC: model ends

// MVC: controller starts
  // function that sets the temperature (number) to the number in the input box
  function handleChangeExample(e) {
    setExampleText(e.target.value);
  }
// MVC: controller ends

// MVC: view starts
  return (
    <div className="App">
      <Header text="Outfit Recommender"/>
    </div>
  );
// MVC: view ends
}

export default App;