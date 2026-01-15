import React, { useState } from 'react'
import { Star } from 'lucide-react';

const Rate = ({rates}) => {
  const [hover,setHover]=useState(0)
  const [rating,setRating]=useState(0)

  const handleClick=(index)=>{
    setRating(index)
  }

  const handleMouseEnter=(index)=>{
    console.log(index)
    setHover(index)

  }
  const handleMouseLeave=()=>{
    console.log(index)
    setHover(rating)
    

  }

  return (
    <div>
     {[...Array(rates)].map((_,index)=>{
      index +=1
      
      return <Star  key={index} 
      className={index<=(hover||rating)?'active':'inactive'}
      onClick={()=>handleClick(index)}
      onMouseEnter={()=>handleMouseEnter(index)}
      onMouseLeave={()=>handleMouseLeave}/>
     })}
      

    </div>
  )
}

export default Rate