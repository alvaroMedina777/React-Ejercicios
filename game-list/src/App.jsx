import { useState } from 'react'
import juegos from "./data/game";
import Card from "./components/Card"
import './App.css'

function App() {
  const [indice, setIndice] = useState(0);
  const [mostrarDescripcion, setMostrarDescripcion] = useState(false);
  const juegoActual = juegos[indice];

  const atras = () => {
    setIndice ((vista) => (vista - 1 + juegos.length) % juegos.length)
    setMostrarDescripcion(false)
  };

  const adelante = () => {
    setIndice ((vista) => (vista + 1) % juegos.length)
    setMostrarDescripcion(false)
  }

  const toggleDescripcion = () => {
    setMostrarDescripcion((vista) => !vista);
  }

  return (
    <div className='app'>
      <h1>Galeria</h1>

      <Card 
        juegos = {juegoActual}
        mostrarDescripcion = {mostrarDescripcion}
        toggleDescripcion = {toggleDescripcion}
      />

      <div className='Botones'>
        <button onClick={atras}>{"< Atras"}</button>
        <span> {indice + 1} / {juegos.length}</span>
        <button onClick={adelante}> {"Adelante >"}</button>
      </div>
    </div>
  )
}

export default juegos;
