import React from 'react'

const info = (props)=>{
    const {name, age} = props.details;
     return (
    <div className='data'>
        <h1>Student name: {name}</h1>
        <h1>Student age: {age}</h1>
    </div>
  )
}

export default info