import React, { useState } from 'react'

function Form({onAddItem}) {
    const[quantity,setQuantity]=useState(1)
    const[description,setDescription]=useState("")
    function handleSubmit(e){
e.preventDefault()
const newitem={
  quantity,description,packed:false,id:Date.now()
 
}
onAddItem(newitem)
}
  return (
    <form className="add-form" onSubmit={handleSubmit}>
        <h3>What do you need for your trip?</h3>
        <select value={quantity} onChange={e=>setQuantity(Number(e.target.value))} >
        {Array.from({length:20},(_,i)=>i+1).map(num=>(
            <option value={num} key={num}>{num}</option>
        ))}
        </select>
     <input type="text" placeholder="item" value={description} onChange={e=>setDescription(e.target.value)} />
     <button>Add</button>

      </form>
  )
}

export default Form