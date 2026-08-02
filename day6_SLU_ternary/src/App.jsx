import React, { useState } from 'react'
import Login from "./Components/Login"
import Register from "./Components/Register"

const App = () => {
const [toggle, settoggle] = useState(false)

  return (
    <div className="bg-gray-300 h-screen flext justify-center items-center">
    {toggle ? <Login settoggle={settoggle}/> : <Register settoggle={settoggle}/>}
    </div>
  )
}

export default App
