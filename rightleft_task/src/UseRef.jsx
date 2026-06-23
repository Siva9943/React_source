import {useState,useRef,forwardRef} from 'react'


export const Button=forwardRef((props,ref)=>{
  console.log(ref);
  
    return(
        <button ref={ref} placeholder={props.placeholder}>{props.placeholder}</button>
    )
}
)

export default function UseRef() {
    const ref=useRef('helloskks');
    const handleStart=()=>{
        ref.current.focus();
    }
  
  return (
    <>
    <input ref={ref} placeholder="Enter a value" />
    <button onClick={handleStart} >Start</button>
    <Button ref={ref} placeholder="search"/>

    </>

  )
}
