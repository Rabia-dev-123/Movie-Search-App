import { useState } from "react"

function TaskList() {
 const [tasks , setList] = useState(["this is my first task"])
 const [input , setInput] = useState("")
 function handleAdd(){
    if(input === "") return        
    setList([...tasks, input]);
    setInput("")
    
 }
 function handleDelete(index){
    const update = tasks.filter((task , i)=> i!== index);
    setList(update);

 }
 return(
    <div>
        <h1>
            Task List 
        </h1>
        <input value = {input} onChange={(e)=> setInput(e.target.value)} placeholder="Enter Task"/>
        <button onClick = {handleAdd}>Add Task</button>
      <ul>
  {tasks.map((task, index)=> (
    <li key = {index}>
      {task}
    <button onClick ={()=> handeDlelete(index)}>Delete</button>
    </li>

  ))}
</ul>
    </div>
 )
}

export default TaskList;