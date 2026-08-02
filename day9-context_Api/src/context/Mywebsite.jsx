import { createContext, useState } from "react";

export let MyShop = createContext();
export const MyShopContextProvider = ({children}) =>{

    const [isCartOpen, setIsCartOpen] = useState(false);
  
    const [cartItems, setcartItems] = useState([])
  return <MyShop.Provider value={{isCartOpen,setIsCartOpen,cartItems,setcartItems}}>
    {children}
  </MyShop.Provider>
}