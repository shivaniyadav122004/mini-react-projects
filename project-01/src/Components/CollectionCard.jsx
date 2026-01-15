import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setRemoveCollection } from '../redux/features/CollectionSlice'

const CollectionCard = ({elem}) => {
  const dispatch=useDispatch()
  let {collection}=useSelector((state)=>state.collection.collection)


  const handleRemoveItem=()=>{
    dispatch(setRemoveCollection(elem))
    localStorage.getItem("collection",JSON.parse(collection))
    
    console.log(elem)
    console.log(collection)



  }

 
   


  return (
    <div className='h-[30%]  relative '>
      <div className='h-full relative'>
      {elem.type==='photos'?<img className='h-full object-cover  ' src={elem.src}></img>:""}
      {elem.type==='videos'?<video autoPlay loop muted className='h-full' src={elem.src}></video>:""}
      </div>
      <div className='absolute bottom-2 left-[10%] px-3 '>
       
        <button className='bg-gray-600 text-white px-3 py-1.2 active:scale-95' onClick={handleRemoveItem}>Remove</button>
      </div>
      
     
    </div>
  )
}

export default CollectionCard