import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {
  const [name, setname] = useState("")
  const [role, setrole] = useState("")
  const [img, setimg] = useState("")
  const [description, setdescription] = useState("")

  const [alluser, setalluser] = useState([])

  const submitHandler =(e)=>{
    e.preventDefault()
    const newuser = {name,role,img,description}
    setalluser(prev => [...prev,newuser])
  }
  const deleteHandler =(deleteidx) =>{
    setalluser(prev=>prev.filter((_,index)=>deleteidx!==index))
  }
  return (
    <div className='bg-black text-white min-h-screen'>
      <form className='px-1 py-2 w-[99%] flex flex-wrap justify-center gap-2' onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input className='px-5 py-2 text-xl lg:w-[48%] text-2x border'
        value={name}
         onChange={(e)=>{
          setname(e.target.value)
          
         }} 
        type="text" 
        placeholder='Enter name' />

        <input  className='px-5 py-2 text-xl lg:w-[48%] text-2x border'
         value={role}
         onChange={(e)=>{
          setrole(e.target.value)
         }}
        type="text" 
        placeholder='Enter role' />

        <input className='px-5 py-2 text-xl lg:w-[48%] text-2x border' 
         value={img}
         onChange={(e)=>{
          setimg(e.target.value)
        }}
        type="text" 
        placeholder='IMG-URL' />

        <input className='px-5 py-2 text-xl lg:w-[48%] text-2x border' 
         value={description}
         onChange={(e)=>{
          setdescription(e.target.value)
         }}
        type="text" 
        placeholder='Enter description' />
        <div className='w-[96.5%] bg-sky-600 text-center py-2 m-2 rounded'>
        <button className='text-2xl font-bold w-full'>createElement</button>
        </div>

      </form>
      <div className='flex justify-center  gap-4 flex-wrap mt-5'>
      {alluser.map((val,idx)=>{
        return <Card
                 key={idx}
                 img={val.img}
                 name={val.name}
                 role={val.role}
                 description={val.description}
                 delete = {()=>deleteHandler(idx)}
               />
      })}
      </div>
    </div>
  )
}

export default App