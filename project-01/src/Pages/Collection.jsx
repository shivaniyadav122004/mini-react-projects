import React from 'react'
import { useSelector } from 'react-redux'
import CollectionCard from '../Components/CollectionCard'

const Collection = () => {
  const {collection}=useSelector((state)=>state.collection)

   const newCollection=JSON.parse(localStorage.getItem('collection'))||[]
   console.log(collection)


  
  
  return (
    <div className='flex h-[90vh] px-3 py-3 justify-center  gap-5 flex-wrap '>
      {newCollection.map((elem,id)=>{
        return <CollectionCard index={id} elem={elem}/>
      
      })}
    </div>
  )
}

export default Collection