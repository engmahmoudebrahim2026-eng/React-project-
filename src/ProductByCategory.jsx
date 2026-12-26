import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Card from './Card'

export default function ProductByCategory() {
    const [products,setProducts]=useState([])
    const {category}=useParams()
    useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products/category/${category}`).then((res)=>setProducts(res.data))
    },[category])
    console.log(products);//For Testing
    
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
  )
}
