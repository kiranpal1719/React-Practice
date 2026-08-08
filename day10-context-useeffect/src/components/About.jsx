import React,{useContext, useEffect} from 'react'
import { MyStore } from '../context/MyContext';

const About = () => {

  let interval = setInterval(()=>{
    console.log("hey i am in About");
    
  },1000);

  useEffect(()=>{
      console.log("About rendering...");

      // only use when your components leaks some memory and if you want to tract any updates
    return ()=>{
      clearInterval(interval);
      console.log("I am triggered kyunki about jaa chuka hai");
      
    };
  },[])
  
  return (
    <div>
      <h1>About</h1>
    </div>
  )
}

export default About
