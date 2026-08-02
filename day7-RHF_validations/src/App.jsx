import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Usercard from './components/Usercard'
import Form from './components/Form'

const App = () => {
  const [toggle, settoggle] = useState(false);
  const [users, setUsers] = useState([])

  return(
    <div className='p-3 h-screen flex flex-col gap-4'>
      <Navbar setToggle={settoggle}/>

      {toggle ? (
        <div className='flex'>
         {
          users.map((elem)=>{
            return <Usercard user={elem}/>
          })
         }
      </div>

      ): (
         <div className='justify-center flex item-center h-[70%]'>
      <Form setUsers={setUsers} settoggle={settoggle}/>
     </div>

      )
      }
      </div>
  );
};

export default App
