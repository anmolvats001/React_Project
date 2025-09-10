import {configureStore}from "@reduxjs/toolkit";
import filter from "./fiterslice";
import signin from "./signinslice";
const store= configureStore({
    reducer:{
        filter:filter,
        signin:signin
    }
})
export default store;