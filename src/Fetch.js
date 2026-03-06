import React,{useState,useEffect} from 'react'

const Fetch = () => {
    const[data,setData]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(result=>result.json())
        .then(answer=>setData(answer))
    })
  return (
    <div>
      {
       data.map(user=><h2 key={user.id}>{user.name}</h2>) 
      }
    </div>
  )
}

export default Fetch
