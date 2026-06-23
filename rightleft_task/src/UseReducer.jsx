import {useState,useReducer} from "react"
// all the logic for state variable

export default function UseReducers(){
    const initialState={
        count:0
    };
    const ReducerFun=(state,action)=>{
        switch(action.type){
            case "INCREMENT":
                return {
                    count:state.count+1
                }
            case "DECREMENT":
                return {
                    ...state,count:state.count-1
                }
        }
    }
    
    const [state,dispatch]=useReducer(ReducerFun,initialState)


        return(
        <>
        <h1>UseReducers</h1>
        <h2>Count: {state.count}</h2>
        <button onClick={()=>dispatch({type:"INCREMENT",payload:"sivaprakash"})}>Increment</button>
        <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrement</button>

        </>
    )
}