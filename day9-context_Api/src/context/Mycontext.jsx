import { createContext, useState, useContext } from "react";

// setup out blank store---
export const MyStore = createContext();


// make a provider of our store who handle data and serves to the customers

export const ContextProvider = ({children}) =>{
  const [centralValue, setcentralValue] = useState("me context se hu")
  const [cartItems, setcartItems] = useState([])
return <MyStore.Provider value={centralValue}>{children}</MyStore.Provider>
}