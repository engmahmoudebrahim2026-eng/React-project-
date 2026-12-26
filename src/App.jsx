import React from "react";
import Products from "./Products";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import ProductDetails from "./ProductDetails";
import Parent from "./Parent";
import NotFound from "./NotFound";
import ProductByCategory from "./ProductByCategory";
import ProductsProvider from "./ProductsProvider";
import ProductsList from "./ProductsList";
// import CounterContext from "./CounterProvider";
import CounterProvider from "./CounterProvider";
import CartProvider from "./CartProvider";
import Cart from "./Cart";

export default function App() {
  return (
    <div>
      <CartProvider>
        <CounterProvider>
          <ProductsProvider>
            <BrowserRouter>
              <Navbar />
              <Routes>
                <Route path="/" element={<Products />} />
                <Route path="/input" element={<Parent />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/products" element={<ProductsList />} />
                <Route path="/details/:id" element={<ProductDetails />} />
                <Route
                  path="/products/:category"
                  element={<ProductByCategory />}
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </ProductsProvider>
        </CounterProvider>
      </CartProvider>
    </div>
  );
}
