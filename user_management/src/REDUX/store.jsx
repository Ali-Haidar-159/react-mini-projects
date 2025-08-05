import { configureStore } from "@reduxjs/toolkit";
import userSlice  from "./ReduxToolkit";

let myStore = configureStore({

    reducer : {user: userSlice} 

}) ;

export {myStore}