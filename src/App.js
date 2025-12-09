import logo from './logo.svg';
import './App.css';
import React  from 'react';
import Header from './components/Header';
import Home from './Home';

function App() {
  let number=1;
  
  
  return (
    <React.Fragment>
      {number>0?<h1>+</h1>:number<0?<h1>-</h1>:<h1>zero</h1>}
    <h1>Hi</h1>
    <h1>hi</h1>
    <Header/>
    <Home/>
    </React.Fragment>

  );
}


export default App;
