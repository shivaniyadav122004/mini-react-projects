import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/SearchSlice'



const Tabs = () => {
  const dispatch=useDispatch()
   const activeTab=useSelector((state)=>state.search.activeTab)
   console.log(activeTab)

  const tabs=['photos','videos','GIF']


  return (
    <div className=' flex gap-2 p-3 justify-center'>
      {tabs.map((elem,id)=>{
        return <button className='bg-amber-700 text-white px-5 py-3 text-xl active:scale-90 border-black rounded-xl ' key={id} onClick={()=>{
          dispatch(setActiveTab(elem))
        }}>{elem}</button>
      })}

    </div>
  )
}

export default Tabs