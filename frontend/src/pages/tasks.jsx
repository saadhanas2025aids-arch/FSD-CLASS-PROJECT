import { useState } from "react";
function Tasks(){
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [dueDate,setDueDate] = useState("");

    return (
        <div>
            <h2>Tasks</h2>
            <input type="text" placeholder="Enter the task title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
            <br/><br/>
            <textarea placeholder="Enter the task description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
            <br/><br/>
            <input type="date" value={dueDate} onChange={(e)=>setDueDate(e.target.value)}/>
            <br/><br/>
            <button>Add Task</button>
        </div>
    )
};
export default Tasks;
