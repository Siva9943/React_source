import React from 'react'
import {useState,useEffect} from 'react'
import './index.css'

// spiner loading logic
// export default function Test({obj}) {
//     const [data,setData]=useState(obj);
//     const [loading,setLoading]=useState(1);
//     useEffect(()=>{
//         setTimeout(() => {
//             setLoading(0);
//         },2000);
//     }, []);

//   return (
//     <>
//     {loading ? <p>Loading...</p> : <p>Data fetched</p>}
//     <Counter loading={loading} setLoading={setLoading}/>
//     <OnTyping/>
//     </>
//   )
// }


// const languages = ["JavaScript", "Python", "Java", "C++", "Ruby"];
// const listItems = [];

// languages.forEach((language, index) => {
//     listItems.push(<li key={index}>{language}</li>);
// });

// export function LanguageList() {
//     return (
//         <div style={{ textAlign: "center" }}>
//             <h1 style={{ color: "green" }}>GeeksForGeeks</h1>
//             <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
//                 Rendering List using forEach method
//             </h2>
//             <ul style={{ listStyleType: "none", padding: 0 }}>
//                 {listItems}
//             </ul>
//         </div>
//     );
// }


// export const Counter=(props)=>{
//     const [value,setValue]=useState(0)
//     const {loading:l,setLoading:s}=props;
    
//     function Increment(){
//         setValue((pre)=>pre+1)
//     }
    
//     return(
//         <>
//         <h1>Counter: {value<0?"negative":value}</h1>
//         <h1>{l},siva</h1>
//         <button onClick={Increment}>Increment</button>
//         <button onClick={()=>setValue(value-1)}>Decremment</button>
//         <button onClick={()=>setValue(0)}>Reset</button>
        

//         </>
//     )
// }

// ontyping

// export default function OnTyping(){
//     const [text,setText]=useState("");
//     const Change=(e)=>{
//         setText(e.target.value);
//     }
//     return(
//         <>
//         <h1>{text}</h1>
//         <input type="text" value={text} onChange={Change}/>
//         </>
//     )
// }

export default function FormData(){
    let initial_obj={
        name:"",
        "age":0,
        "location":""
    }
    const [form,setForm]=useState(initial_obj)
    
    const ChangeName=(e)=>{
        setForm({...form,name:e.target.value})
        
    }
    console.log(form);

    return(
        <>
        <h1>Name</h1>
        <input type="text" onChange={ChangeName}  placeholder='Enter the Name'/>
        </>
    )
}


