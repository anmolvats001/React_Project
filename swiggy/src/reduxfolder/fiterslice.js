import { createSlice } from "@reduxjs/toolkit";

const filter=createSlice({
    name:"filter",
    initialState:{
        filtervalue:null
    },
    reducers:{
        setfiltervalue:(state,action)=>{
            state.filtervalue=action.payload
        }
    }
})
export const {setfiltervalue}=filter.actions;
export default filter.reducer ;