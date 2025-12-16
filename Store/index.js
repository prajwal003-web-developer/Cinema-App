import { create } from 'zustand'

export const useDbStore = create((set)=>({
    data:{},
    setData:(data)=>set({data:data})
}))