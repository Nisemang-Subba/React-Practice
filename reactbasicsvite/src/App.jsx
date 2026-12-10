import {useState,useEffect,useRef,useCallback } from "react";

function App(){

  const [name,setName]=useState("")
  const inputRef=useRef(null)


  function handleChange(event){
    setName(event.target.value)
    console.log(event.target.value)
  }

  function focus(){
    inputRef.current.focus()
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
    ref={inputRef}
    />

    <br /><br />

    <button onClick={focus}>Focus</button>
    <button onClick={welcome} style={{marginLeft:"5px"}}>Welcome</button>
    </>
  )
}

export default App