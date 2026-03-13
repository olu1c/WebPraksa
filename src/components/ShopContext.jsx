import { createContext,useState,useEffect } from "react";

export const ShopContext=createContext();

export function ShopProvider({children}){
    const[shops,setShops]=useState([]);

   useEffect(() => {
    // fetch podataka samo jednom
    fetch("http://localhost:8000/shopDatas")
      .then(res => res.json())
      .then(data => setShops(data.shopDatas))
      .catch(err => console.error(err));
  }, []);

  return(<ShopContext.Provider value={{shops}}>
    {children}
  </ShopContext.Provider>)
}