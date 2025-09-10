import { createSlice } from "@reduxjs/toolkit";
import { data } from "react-router-dom";
let signin= createSlice({
    name:"signin",
    initialState:{
        toogle:false,
        data:JSON.parse(localStorage.getItem("signin"))||null
    },
    reducers:{
        setdata:(state,action)=>{
            localStorage.setItem("signin",JSON.stringify(action.payload));
            state.data=action.payload
            console.log(state.data)
        },
        deletesignin :(state,action)=>{
            localStorage.removeItem("signin")
            state.data=null
        },
        setstate2:(state)=>{
            state.toogle=!state.toogle
        }
    }
})
export const {setdata,deletesignin,setstate2}=signin.actions;
export default signin.reducer