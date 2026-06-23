import {useState,useEffect} from "react"
import axios from "axios"

// export default function UseEffects(){
//     const [count,setCount]=useState(0);

//     useEffect(()=>{
//         fetch("https://dummyjson.com/users")
//         .then(res=>res.json())
//         .then(data=>console.log(data))
//     },[count])
//     return(
//         <>
//             <h1>UseEffects</h1>
//             <h2>Count: {count}</h2>
//             <button onClick={()=>setCount(count+1)}>Increment</button>
//         </>
//     )
// }

export default function UseEffects(){
     
    // const [data,setData]=useState([])
    // const URL="https://dummyjson.com/users";
    // const getData=async()=>{
    //     try{
    //         let data = await axios.get(URL)
    //         setData(data.data.users)
    //         console.log(data.data.users)
    //     }
    //     catch(err){
    //         return err;
    //     }
    // }

    // useEffect(()=>{
    //     getData()
    // },[])
    // return(
    //     <>
    //         <h1>UseEffects</h1>
    //         {data.length > 0 ? data.map(user => <div key={user.id}>{user.firstName} {user.lastName}</div>) : "Loading..."}
    //     </>
    // )

    const [count,setCount]=useState(0);
    useEffect(()=>{
        const timer=setInterval(()=>{
            setCount(prevCount=>prevCount+1)
        },1000)
        return ()=>{
            clearInterval(timer)
        }
    },[])

    return (
        <>
        <h1>Counter</h1>
        <h2>Count: {count}</h2>
        </>
    )






}