import React, { useState } from 'react'

export default function Parent() {
    const[name,setName]=useState("")
  return (
    <div>
        <h1>{name}</h1>
        <input type="text" value={name}  onChange={(e)=>setName(e.target.value)}  />
    </div>
  )
}
