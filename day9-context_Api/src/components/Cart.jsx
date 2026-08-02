import React, { useContext } from "react";
import { MyShop } from "../context/Mywebsite";

const Cart = () => {
  let {cartItems} = useContext(MyShop);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          🛒 My Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-600">
              Your Cart is Empty
            </h2>
          </div>
        ) : (
          <>
            <div className="space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-6 items-center"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-32 object-contain"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                      {item.description.substring(0, 120)}...
                    </p>

                    <p className="text-green-600 font-bold text-xl mt-4">
                      ${item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="mt-8 bg-white shadow-md rounded-xl p-6 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">
                  Total Items: {cartItems.length}
                </h2>

                <p className="text-2xl font-bold text-green-600 mt-2">
                  Total: ${totalPrice.toFixed(2)}
                </p>
              </div>

              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;