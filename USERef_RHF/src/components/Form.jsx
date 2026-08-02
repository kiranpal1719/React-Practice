import React, { useRef } from 'react'
import { useState } from 'react';

const Form = () => {
console.log("form rendering...");

  
const formRef = useRef({});
console.log(formRef);



const handleSubmit = (e) =>{
e.preventDefault();
console.log(formRef.current.productName.value);
console.log(formRef.current.price.value);
console.log(formRef.current.category.value);
console.log(formRef.current.image.value);

}


  return (
    <div className='w-80'>
      <form onSubmit={handleSubmit} 
      className='flex p-6 rounded bg-white flex-col gap-4'>
        <input 
        ref={(e) => (formRef.current.productName = e)}
        
        className='p-2 border border-gray-400 rounded' type="text" placeholder='Product name'/>
        <input 
        ref={(e) => (formRef.current.price = e)}

         className='p-2 border border-gray-400 rounded' type="text" placeholder='Price'/>
        <span>Select Category:</span>
        <select ref={(e) => (formRef.current.category = e)}
    
         className='p-2 border border-gray-400 rounded'>
          <option value="men">Men</option>
          <option value="Women">Women</option>
          <option value="Kid">Kid</option>
        </select>
        <input 
        ref={(e) => (formRef.current.image = e)}
         className='p-2 border border-gray-400 rounded' type="text" placeholder='image'/>
        <button 
        className='bg-blue-600 rounded p-2 text-white'>CREATE</button>
      </form>
    </div>
  )
}

export default Form
