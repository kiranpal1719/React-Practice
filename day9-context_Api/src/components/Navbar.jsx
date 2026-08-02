import React, { useContext } from 'react'
import { MyShop } from '../context/Mywebsite'

const Navbar = () => {

  let {setIsCartOpen} = useContext(MyShop)
  return (
    <div className='flex item-center justify-between bg-black p-5 rounded text-white'>
      <div>logo</div>
      <div className='flex gap-10 text-xl text-white'>
        <p onClick={()=> setIsCartOpen(false)} className='cursor-pointer'>Home</p>
        <p onClick={()=> setIsCartOpen(true)} className='cursor-pointer'>Cart</p>
      </div>
      <button>Login</button>
    </div>
  )
}

export default Navbar
