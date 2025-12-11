import React from 'react'
import Addtask from './Addtask'
import ListTask from './ListTask'
import './Todo.css'
import { useState } from 'react'


const Todo = () => {
    const[task,settask]=useState([]);

const addTask=(title)=>{
    const newTask=[...task,{title}]
    settask(newTask);
}
const removeTask=(index)=>{
    
    const newTask=[...task];
    newTask.splice(index,1)
    settask(newTask)
}

  return (
    <>
    <div className="todo-container">
        <div className='header'>TodoApp</div>
        <div className='addtask'>
            <Addtask addtasked={addTask}/></div> 
        <div className='list tasks'>
            {task.map((tasked,index)=>(  <ListTask taske={tasked} removeTask= { removeTask} key={index} index={index}/>))}
         
        </div>
    </div>
    </>
  )
}

export default Todo
