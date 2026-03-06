import React ,{useState}from 'react'

const Form = () => {
    const[user,setUser]=useState("")
    const submit=(e)=>{
        e.preventDefault()
        alert("Submitted")
    }
  return (
    <div>
      <form onSubmit={submit}>
        <input type="text" onChange={(e)=>setUser(e.target.value)}/>
        <button type="submit">submit</button>
      </form>
    </div>
  )
}

export default Form
