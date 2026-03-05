import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import AddUser from './components/AddUser';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Cards from './components/Cards';
function App() {
  return (
    <div className="App">
      <h1>Memory Game - React</h1>

<Cards/>
   
    
    </div>
  );
}

export default App;
