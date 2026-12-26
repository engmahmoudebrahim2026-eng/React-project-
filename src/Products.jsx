import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Card from "./Card";
import { ProductsContext } from "./ProductsProvider";

export default function Products() {
 const products=useContext(ProductsContext)

  return (
    <>
      {products ? (
        <div className="container">
          <div className="row">
            {products.map((product) => (
              <div className="col-md-3 mb-3">
                <Card product={product} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="d-flex justify-content-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
    </>
  );
}
