import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import Spinner from './Spinner';
const Parta = () => {
    const [spin,setSpin]=useState(false);   
  const[gif,setGif]=useState("");
  const fetchGif = async () => {
    try {
      setSpin(true);
      const res = await axios.get(
        "https://g.tenor.com/v1/random?q=funny&key=LIVDSRZULELA&limit=1"
      );

      const imageUrl = res.data.results[0].media[0].gif.url;

      setGif(imageUrl);
    } catch (err) {
      console.log(err);
    } finally {
      setSpin(false);
    }
  };

  useEffect(()=>{
    fetchGif();
  },[]);
  return (
    <div className='parta'>
        <h3>A random gif</h3>
       <div className='gifa'> 
        {(!gif || spin) ? <Spinner /> : <img src={gif} alt="gif" />}
       </div>
        <button onClick={fetchGif}>GENERATE</button>
    </div>
  )
}

export default Parta