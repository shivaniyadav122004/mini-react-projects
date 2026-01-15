import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCollection } from '../redux/features/CollectionSlice'

const ResultCard = ({item}) => {

  // const [coll,setColl]=useState([])


  const dispatch=useDispatch()
  const {collection}=useSelector((state)=>state.collection)
  
  

  const handleCollection=()=>{
    console.log(item)
    // let updatedColl=[...coll,item]
    // setColl((prev)=>[...prev,item])
    
  
      dispatch(setCollection(item))
      console.log(collection)
      let updatedCollection=collection
      localStorage.setItem("collection",JSON.stringify(updatedCollection))
      alert("item is added in collection")
      
    

   }

  
  return (
    <div className='h-[30%]  relative '>
      <div className='h-full relative'>
      {item.type==='photos'?<img className='h-full object-cover  ' src={item.src}></img>:""}
      {item.type==='videos'?<video autoPlay loop muted className='h-full' src={item.src}></video>:""}
      </div>
      <div className='absolute bottom-2 left-[10%] px-3 '>
       
       <button className='bg-gray-600 text-white px-3 py-1.2 active:scale-95' onClick={handleCollection}>ADD</button>
      </div>
      
     
    </div>
  )
}

export default ResultCard