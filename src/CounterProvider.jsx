import { createContext, useState } from "react";

export const CounterContext=createContext()
import React from 'react'

export default function CounterProvider({children}) {
    const [count,setCount]=useState(0)
    const increment=()=>setCount(count+1)
  return (
    <CounterContext.Provider value={{count,increment}}>
        {children}
    </CounterContext.Provider>
  )
}
