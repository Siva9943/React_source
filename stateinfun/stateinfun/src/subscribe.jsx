import { useState } from "react";

export default function Subscribe(){
    let [count, setCount] = useState(45);

    const plus =() =>{
        setCount(count+1)
        console.log(plus,"inside")
    }
    console.log(plus,"outside")
    if(count>=50){
        <h1>You won Silver</h1>
    }


    return(
        <>
            <div className={`container ${count==50 ? "active" : "deactive"}`}>
                {count==50 ? <h1>You won a Silver Play Button</h1> : null}
                <button onClick={plus}>Subscribe {count} K</button>
                <h1></h1>
            </div>
        </>
    )
}