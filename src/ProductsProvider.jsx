import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ProductsContext = createContext();
// import React from "react";

export default function ProductsProvider({ children }) {
  const [products, setProducts] = useState(null);
  useEffect(() => {
    // axios
    //   .get("https://fakestoreapi.com/products")
    //   .then((res) => console.log(res.data));
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => setProducts(response.data));
  }, []);
  console.log(products); //For Testing
  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  );
}
