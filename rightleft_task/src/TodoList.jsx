import {useState} from "react"

export default function Todo(){
    const [tasks,setTasks]=useState([]);
    const [todo,setTodo]=useState()
    const AddTask=(e)=>{
        const task=e.target.value;
        if(task.trim()!==""){
            setTasks([...tasks,task]);
            setTodo("");
        }
    }
    const deleteTask=(id)=>{
        const updatedTask=tasks.filter((item,i)=>i!==id)
        setTasks(updatedTask);
    }
    return(
        <>
            <h1>Todo List</h1>
            <div>
                <input value={todo} onClick={AddTask} placeholder="Enter your task"/>
            </div>

            <h1>Task list</h1>
            {tasks.length==0?<p>No task Added</p> : 
            tasks.map((task,id)=>(
                <div key={id}>
                    <input type="checkbox"></input>
                    <span>{task}</span>
                    <button onClick={() => deleteTask(id)}>
                        Delete
                    </button>
                </div>
            ))
            }
        </>
    )
}