import React from 'react'
import { useForm } from 'react-hook-form'
import { useState } from 'react'



const Form = ({setUsers,settoggle}) => {

  
  
  


  let {register, handleSubmit, reset, formState:{errors}} = useForm({
    mode:"onChange"
  });

  console.log("errors",errors);
  
  let formSubmit = (data) =>{
console.log(data);
setUsers(prev => [...prev, data]);
reset();
settoggle((prev)=>!prev)
  }
  
  return (
    <div className='flex flex-col items-center gap-3'>
      <h1 className='text-xl font-bold'>Create User</h1>
      <form onSubmit={handleSubmit(formSubmit)}
        
      className='w-90 flex flex-col bg-black gap-3 p-4 rounded border-2 border-white text-white'>
        <input {...register("name", {required:"Name is required",})} className='p-2 rounded outline-0 border border-white' type="text" placeholder='Name'/>
        {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
        <input {...register('email', {required:"Email is required",
          pattern:{
            value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message:"please enter your valid email"
          }
        })} className='p-2 rounded outline-0 border border-white' type="email" placeholder='Email'/>
        {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
        <input {...register('mobile', {required:"Mobile is required",
          minLength:{
            value:10,
            message:"Minimum 10 digits are required",
          },
          maxLength:{
            value:10,
            message:"Maximum 10 digits are required",
          }
        })} className='p-2 rounded outline-0 border border-white' type="number" placeholder='Mobile'/>
        {errors.mobile && <p className='text-red-500'>{errors.mobile.message}</p>}
        <input {...register('image', {required:"Image is required",})} className='p-2 rounded outline-0 border border-white' type="url" placeholder='Image'/>
        {errors.image && <p className='text-red-500'>{errors.image.message}</p>}
        <button className='text-white bg-blue-700 p-2 rounded-xl cursor-pointer'>Add User</button>
      </form>
    </div>
  )
}

export default Form
