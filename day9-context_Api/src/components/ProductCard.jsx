import { useContext } from "react";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";
import { MyShop } from "../context/Mywebsite";

const ProductCard = ({ product}) => {
  let {setcartItems} = useContext(MyShop);
  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="relative h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-48 object-contain group-hover:scale-110 transition-transform duration-500"
        />

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition">
          <FaHeart size={14} />
        </button>

        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h2 className="font-semibold text-lg text-gray-800 line-clamp-2 h-14">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center mt-2">
          <FaStar className="text-yellow-400" />
          <span className="ml-1 text-sm font-medium">
            {product.rating.rate}
          </span>

          <span className="text-gray-500 text-sm ml-2">
            ({product.rating.count} Reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-4">
          <h3 className="text-2xl font-bold text-blue-600">
            ${product.price}
          </h3>

 <button
  onClick={() => {
    setcartItems(prev => [...prev, product]);
    setIsCartOpen(true);
  }}
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
>
  <FaShoppingCart />
  Add
</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;