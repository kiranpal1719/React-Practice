import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='p-4 flex item-center justify-between bg-black text-white rounded'>
      <div>
        <img width={35} className='rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0KOvSarxt3113rJID1IwwKjNy3OvZ3dX9ekPt_5u1A&s=10" alt="" />
      </div>
      <div className='flex gap-6  font-semibold'>
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
      <button onClick={() => setToggle((prev) => !prev)} className='p-2 bg-blue-700 cursor-pointer rounder'>Create User</button>
    </div>
  )
}

export default Navbar
