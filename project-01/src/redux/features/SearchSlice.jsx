import { createSlice } from "@reduxjs/toolkit";

const SearchSlice=createSlice({
  name:"search",
  initialState:{
    query:"",
    activeTab:"photos",
    results:[],



  },
  reducers:{
    setQuery(state,action){
      state.query=action.payload
    },
    setActiveTab(state,action){
      state.activeTab=action.payload
    },
    setResults(state,action){
      state.results=action.payload
    }

  }
})
export const {setQuery,setActiveTab,setResults}=SearchSlice.actions


export default SearchSlice.reducer