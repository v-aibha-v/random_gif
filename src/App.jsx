import { useEffect, useState } from 'react'
import Parta from './components/Parta'
import Partb from './components/Partb'
import './App.css'
import axios from "axios"

function App() {
  return(
    <div className='wrapper'>
    <h2 className='heading'>RANDOM GIFS</h2>
      <Parta></Parta>
      <Partb></Partb>
    </div>
  )
}

export default App
