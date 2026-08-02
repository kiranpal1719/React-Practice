import React from 'react'

const Login = ({settoggle}) => {
  return (
     <div className="bg-white w-90 p-6 rounded-xl flex flex-col gap-4">
      <h1>Login</h1>
   <form className='flex flex-col gap-4' action="">
    <input className="p-2 border-gray-400 rounded" type="text" placeholder="Name"/>
      <input className="p-2 border-gray-400 rounded" type="text" placeholder="Email"/>
      <input className="p-2 border-gray-400 rounded" type="text"  placeholder="Password"/>
      <button className="p-2 bg-blue-600 text-white rounded">Login</button>
   </form>
   <p>Didn't have an account? <span onClick={()=> settoggle(prev => !prev)
   } className="text-blue-600 cursor-pointer">Register here</span></p>
    </div>
  )
}

export default Login
