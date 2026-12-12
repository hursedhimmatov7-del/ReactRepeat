import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { atom } from 'jotai'
import { create } from "zustand";

export const useTodo = create((set) => ({
  data2: [
    {
      id: "1",
      age: "20",
    },
    {
      id: "2",
      age: "22",
    },
  ],
   deleteUserZustand:(id)=> set((state)=> ({data2:state.data2.filter((el)=> el.id != id)}) ),
   addUserZustand:(user)=> set((state)=> ({data2:[...state.data2,user]})),
   editUserZustand:(user)=> set((state)=> ({
     data2: state.data2.map((el)=> el.id === user.id ? { ...el, ...user } : el)
   })),
}))
const initialState = {
  data: [{
    id: "1",
    name: "Alex",
    status: true,
  },
  {
    id: "2",
    name: "John",
    status: false,
  }]
}


export const dataJotai = atom([
  {
    id: "1",
    job: "Coder"
  },
  {
    id: "2",
    job: "ShitCoder"
  }
])

export const deleteJotai=atom(null, (get,set,id)=> {
    set(dataJotai, get(dataJotai).filter((el)=> el.id!==id))
})
export const addUserJotai=atom(null, (get,set,user)=> {
  set(dataJotai, [...get(dataJotai),user])
} )
export const editUserJotai=atom(null, (get,set,user)=> {
  set(dataJotai, get(dataJotai).map((el)=> el.id === user.id ? { ...el, ...user } : el))
})

export const counterSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    deleteUser: (state, { payload }) => {
      state.data = state.data.filter((el) => el.id != payload)
    },
    addUserRedux:(state, {payload})=>{
     state.data=[...state.data,payload]
    },
    editUserRedux:(state, {payload})=>{
     state.data=state.data.map((el)=> el.id === payload.id ? { ...el, ...payload } : el)
    }
  },
})

export const {deleteUser,addUserRedux,editUserRedux}=counterSlice.actions
export default counterSlice.reducer
