import React from 'react'
import "./Homechild.css"

const Homechild = () => {
    const headingstyle={
        color:"blue"
    }
    const dbclickHandle=(name)=>{
      alert("hello"+name);
    }
  return (
    <>
    <h2  className="child" style={headingstyle}>child comp</h2>
    <button className='login'>Login</button>
    <h1 onDoubleClick={()=>dbclickHandle("name")}>click </h1>
    </>
    
  )
}

export default Homechild