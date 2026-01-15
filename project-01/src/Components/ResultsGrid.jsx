import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchVideos } from '../api/MediaApi'
import { setResults } from '../redux/features/SearchSlice'
import ResultCard from './ResultCard'

const ResultsGrid = () => {
  let dispatch=useDispatch()


const {query,activeTab,results}=useSelector((store)=>store.search)


useEffect(()=>{
  const getData=async()=>{

  let data=[]
  if(activeTab==='photos'){
     const res=await fetchPhotos(query)
     
     data=res.results.map((elem)=>({
      src:elem.urls.full,
      type:'photos',
      title:elem.alt_description
      

     }))
    
  }
  if(activeTab==='videos'){
    const res=await fetchVideos(query)
    console.log(res)
    data=res.videos.map((elem)=>({
      src:elem.url,
      type:'videos',
      title:elem.user.name
      
    }))
    
  }
  console.log(data)
  dispatch(setResults(data))
}
getData()

},[query,activeTab])
console.log(results)


  return (
    <div className='flex h-[90vh] px-3 py-3 justify-center  gap-5 flex-wrap '>
      {results.map((item , id)=>{
        return <ResultCard  key={id} item={item}/>

      })}

      
     
    </div>
  )
}

export default ResultsGrid