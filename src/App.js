import React from 'react';
import './App.css';
import Cards from './components/Cards'; // Solo importamos el contenedor

function App() {
  return (
    <div className="App">
         <h1 className="text-center py-4">It works !! React</h1>
         <Cards /> 
    </div>
  );
}

export default App;