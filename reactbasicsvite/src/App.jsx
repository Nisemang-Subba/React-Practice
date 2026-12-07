import {useState,useEffect,useRef,useCallback } from "react";

function App(){

  const [name,setName]=useState("")

  function handleChange(event){
    setName(event.target.value)
    console.log(event.target.value)
  }
  return(
    <>
    <h1>Student Application Form</h1>

    <label htmlFor="name">Name: </label>
    <input 
    id="name"
    type="text" 
    placeholder="Enter your name"
    value={name}
    onChange={handleChange}
    />
    </>
  )
}

export default App