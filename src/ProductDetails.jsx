import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
export default function ProductDetails() {
  const {id}=useParams()
  const[product,setProduct]=useState({})
  // console.log(id);//For Testing
  useEffect(()=>{
    axios.get(`https://fakestoreapi.com/products/${id}`).then((res)=>setProduct(res.data))
  },[id])
  console.log(product);
  
  return (
    <div className='container'>
      <div className="card w-75 mx-auto p-3">
        <img src={product.image} height={500} alt="" />
        <h4>{product.title}</h4>
        <Link to={"/"} className='btn btn-info w-100'>Back To Home</Link>
      </div>
    </div>
  )
}
