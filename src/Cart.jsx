import React, { useContext } from 'react'
import { CartContext } from './CartProvider'

export default function Cart() {
    const {cart,deleteProduct}=useContext(CartContext)
    console.log(cart);//For Testing
    
  return (
     <>
          {cart ? (
            <div className="container">
              <div className="row">
                {cart.map((product) => (
                  <div className="col-md-3 mb-3">
                    {/* <Card product={product} /> */}
                    <div class="card">
                        <img class="card-img-top" src={product.image} height={200} alt="Title" />
                        <div class="card-body">
                            <h4 class="card-title">{product.title.substring(0,10)}</h4>
                            <p class="card-text">Text</p>
                            <button className='btn btn-danger' onClick={()=>deleteProduct(product)}>Delete</button>
                        </div>
                    </div>
                    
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
