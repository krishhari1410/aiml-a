import React from 'react'

const List = () => {
    const data=[2,3,4,5]
  return (
    <div>
      {data.map((d)=>(
        <h2>{d}</h2>
      ))}
    </div>
  )
}

export default List
