import React from 'react'

const WithIndex = () => {
    const data=[1,3,3,4]
  return (
    <div>
      {data.map((d,index)=>(
        <h3 key={index}>{d}</h3>
      ))}
    </div>
  )
}

export default WithIndex
