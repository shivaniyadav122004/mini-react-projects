import React from 'react'

import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router'
import Home from './Pages/Home'
import Collection from './Pages/Collection'



const App = () => {

  
  return (
    <div className='min-h-screen'>
      <Navbar/>

      <Routes>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/collection' element={<Collection/>}></Route>
      </Routes>
  
     
    </div>
  )
}

export default App