import React from 'react'
import SearchBar from '../Components/SearchBar'
import Tabs from '../Components/Tabs'

import ResultsGrid from '../Components/ResultsGrid'
import { useSelector } from 'react-redux'

const Home = () => {

  const query=useSelector((state)=>state.search.query)
  return (
    <div>
      <SearchBar/>

      {query?<div><Tabs/>
      <ResultsGrid/></div>:""}
     

    </div>
  )
}

export default Home