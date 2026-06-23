import { useState } from "react";

export default function StateInFun() {
    let [count, setCount] = useState(0);

    // const plus =() =>{
    //     setCount(count+1)
    // }
    // const minus =() =>{
    //     if(count>0){
    //         setCount(count-1)
    //     }
        
    // }
    // const re =() =>{
    //     setCount(count=0)
    // }

    // const total = (data) =>{
    //     switch(data){
    //         case "plus":
    //             setCount(count+1)
    //             break;
    //         case "minus":
    //             setCount(count-1)
    //             break;
    //         default:
    //             setCount(count=0)
                
    //     }
    // }

    const total = (data) =>{
        if(data=="plus"){
            setCount(count+1)
        }
        else if(data=="minus"){
            if(count>0){
                setCount(count-1)
            } 
        }
        else{
            setCount(count=0)
        }
    }
    return(
        <>
            <h1>I am Function Component</h1>
            <h1>{count}</h1>
            <button onClick={()=>total("plus")}>Incr</button>
            <button onClick={()=>total("minus")}>Decr</button>
            <button onClick={()=>total("re")}>Reset</button>
        </>
    )
}