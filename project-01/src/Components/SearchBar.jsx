import React, { useState } from 'react'
import { useDispatch, useSelector} from 'react-redux'
import { setQuery } from '../redux/features/SearchSlice'


const SearchBar = () => {
  const[text,setText]=useState("")
  const dispatch=useDispatch()
  const query=useSelector((state)=>state.search.query)
  


  
  const submitHandler=(e)=>{
    e.preventDefault()
    console.log("submit")
    console.log(text)
    dispatch(setQuery(text))
    console.log(query)

    setText('')
  
   
  
  }


  return (
    <div className=' flex width-full bg-gray-600 text-black  py-5 px-5 items-center justify-center'>

      <form onSubmit={(e)=>{submitHandler(e)}} className=' flex gap-4'>
      <input  className=' border px-7 py-3 border-black rounded-2xl text-xl ' value={text} onChange={(e)=>{setText(e.target.value)}} type='text' placeholder='search here.....'></input>
      <button className='bg-green-400 border px-5 py-2 border-black text-xl rounded-2xl text-black'>Search</button>

      </form>
    </div>
  )
}

export default SearchBar