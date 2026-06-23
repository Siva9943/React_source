import { useState } from "react"
import React from "react"

export default function Counter(){
    const [count,Setcount]=useState(0)
        return(
            <>
            <button onClick={()=>Setcount(()=>count+1)}>Click this {count}</button>
            </>
        )
    }
        
    