import React, {useContext} from 'react'
import { MyStore } from '../context/MyContext';

const Home = () => {
  let {count, setCount} = useContext(MyStore);

  
  console.log("Home rendering...");
  
  return (
    <div>
      <h1>Home</h1>
        <h1>hello-{count}</h1>
            <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default Home
