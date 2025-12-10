import React from 'react'

const ListTask = ({taske,index,removeTask}) => {
  return (
    <>
        <div className="listtask">
            {taske.title}
            <button  onClick={()=>{removeTask(index)}} className="deletebtn">Delete</button>
        </div>
    </>
  )
}

export default ListTask