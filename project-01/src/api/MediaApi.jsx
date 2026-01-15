import axios from 'axios'

const UNSPLASH_KEY=import.meta.env.VITE_UNSPLASH_KEY
const PIXELS_KEY=import.meta.env.VITE_PIXELS_KEY


export const fetchPhotos=async(query,page=1,per_page=30)=>{
  let res= await axios.get('https://api.unsplash.com/search/photos',{
    params:{query,page,per_page},
    headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
  })
  return res.data
}


export const fetchVideos=async(query,per_page=15)=>{
  let res=await axios.get('https://api.pexels.com/videos/search',{
    params:{query,per_page},
    headers:{Authorization:PIXELS_KEY}
  })
  return res.data
}


