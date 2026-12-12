import { configureStore } from "@reduxjs/toolkit";
import dataSlicereducer from "./data"
import asyncDataReducer from "./asyncData"

const store = configureStore({
   reducer : {
      dataSlice: dataSlicereducer,
      asyncData: asyncDataReducer,
   }
})
export default store
