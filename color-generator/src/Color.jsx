import React, { useState } from 'react'

const Color = () => {

  const[color,setColor]=useState(0)
  const[typeOfColor,SetTypeOfColor]=useState('hex')

   const handleRandomColor=()=>{
    let a=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)
    let c=Math.floor(Math.random()*256)

    console.log(a)
    let random= `rgb( ${a},${b},${c})`
    setColor(random)


   }

   const handleCreateRandomHexColor=()=>{
    const hex=[0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"]
    let hexColor="#"

    for(let i=0;i<6;i++){
      hexColor +=hex[Math.floor(Math.random()*hex.length)]

    }
    console.log(hexColor)
    setColor(hexColor)
   }

  return (
    <div style={{
      height:'100vh',
      width:'100vw',
      display:'flex',
      flexDirection:"column",
      alignItems:'center',
      gap:'100px',
      justifyContent:'center',
      background:color,
    }}>
      <div style={{display:'flex',gap:'10px'}}>
        <button onClick={()=>{handleRandomColor(), SetTypeOfColor('random')}}>Random color</button>
         <button onClick={()=>{handleCreateRandomHexColor(), SetTypeOfColor('hex')}} >hex color</button>
      </div>
        
      <div style={{fontSize:'40px'}} >
      {typeOfColor==='hex'?<div >hex color is - {color}</div>:<div>random color is -{color}</div>}
       </div>

    </div>
  )
}

export default Color