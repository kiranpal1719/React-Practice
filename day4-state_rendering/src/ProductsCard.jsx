import React from 'react'

const ProductsCard = ({ product, del }) => {
  return (
    <div className="p-2 border-2 flex flex-col gap-3 rounded">
      <div>
        <img src={product.image} alt="" />
      </div>
      <div className="w-60">
        <h2 className="font-semibold">{product.title.substring(0,15)}</h2>
        <p className="text-xs">{product.category}</p>
        <p className="text-green-600">{product.price}</p>
      </div>
      <button onClick={()=>del(product.id)} className="p-2 bg-red-500">Delete</button>
    </div>
  )
}

export default ProductsCard
