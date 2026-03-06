import React,{useState} from 'react'

const WithId = () => {
    const [data,setData]=useState([
        {id:1,name:"xyz",role:"student"},
        {id:2,name:"abc",role:"developer"},
        {id:3,name:"pqr",role:"teacher"}
    ])
  return (
    <div>
      {data.map((d)=>
    <h2 key={d.id}>{d.name}{d.role}</h2>)}
    </div>
  )
}

export default WithId
