import React from 'react'
import {useForm} from 'react-hook-form'

const RHF = () => {
console.log("RHF Rerendering...");



  let {
    register,
    handleSubmit,
     reset,
      formState:{errors},
    } = useForm();
  

    const formSubmit = (data) => {
      console.log(data);
      reset();
      
    }
  
  return (
   <div className='w-80'>
    React Hook Form
      <form onSubmit={handleSubmit(formSubmit)}
      className='flex p-6 rounded bg-white flex-col gap-4'>
        <input 
        {...register("productName")}        
        className='p-2 border border-gray-400 rounded' type="text" placeholder='Product name'/>

        <input 
        {...register("price")}  
         className='p-2 border border-gray-400 rounded' type="text" placeholder='Price'/>
      
        
        <input
         {...register("category")}  
        className='p-2 border border-gray-400 rounded' type="text" placeholder='category'/>
       

        <input 
        {...register("image")}  
         className='p-2 border border-gray-400 rounded' type="text" placeholder='image'/>
        <button 
        className='bg-blue-600 rounded p-2 text-white'>CREATE</button>
      </form>
    </div>
  )
}

export default RHF
