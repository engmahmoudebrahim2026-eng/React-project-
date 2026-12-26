import React, { useContext } from 'react'
import { ProductsContext } from './ProductsProvider'
import Card from './Card'

export default function ProductsList() {
    const products=useContext(ProductsContext)
  return (
    <>
          {products ? (
            <div className="container">
              <div className="row">
                {products.slice(0,4).map((product) => (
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
  )
}
