import React from 'react'
import { Link } from 'react-router'


const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-3 py-5 bg-gray-400'>
      <h1 className='font-bold '>MEDIA SEARCH</h1>
      <div className='flex gap-5'>
        <p className='bg-amber-700 px-3 py-2 font-semibold rounded-xl text-white'><Link to='/home'>Search</Link></p>
        <p className='bg-amber-700 px-3 py-2 font-semibold rounded-xl text-white'><Link to='/collection'>Collection</Link></p>
      
      </div>
    </div>
  )
}

export default Navbar