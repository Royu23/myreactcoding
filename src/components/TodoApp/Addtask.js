


import React from 'react'
import{ useState } from 'react'

const Addtask = ({addtasked}) => {
    const [value,setvalue]=useState("");
    const additem=()=>{

        addtasked(value);
        setvalue("");
    }
  return (
    <>
        <div className='input-container'>
           <input type="text"  className="input" placeholder='Add your task here...' 
              value={value}
          onChange ={(e)=>{
            setvalue(e.target.value);
           }}
            />
           
           <button  onClick={additem} className='addbtn'>Add Task</button>
        
        </div>
        </>
  )
}

export default Addtask