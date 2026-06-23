import { useEffect } from "react"
import { useState } from "react"

export default function LifecycleinFUN(){
       const [count,setCount]=useState(0)       
    useEffect(function(){
        count>0?alert("welcome"):alert("updating")
    },[count])
    const incre=()=>{
        setCount(count+1)
    }
    useEffect(function(){
        return ()=> alert("bye bye ")
    })
    return(
        <>
        <h1>{count}</h1>
        <button onClick={incre}>increment</button>
        </>
    )
}