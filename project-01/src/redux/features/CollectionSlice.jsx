import { createSlice } from "@reduxjs/toolkit";


let CollectionSlice=createSlice({
  name:'collection',
  initialState:{
    collection:[],
  },
  reducers:{
    setCollection(state,action){
      state.collection.push(action.payload)
  
      
      
    },

    setRemoveCollection(state,action){
     let removeElement= state.collection.filter((elem)=>elem.title!==action.payload.title)
     state.collection=removeElement
     localStorage.setItem('collection',JSON.stringify(removeElement))
     

    }
  }
})

export const{setCollection,setRemoveCollection}=CollectionSlice.actions

export default CollectionSlice.reducer