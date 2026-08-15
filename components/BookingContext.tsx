'use client';import {createContext,useContext,useState} from 'react';
const C=createContext({open:false,setOpen:(v:boolean)=>{}});export function BookingProvider({children}:{children:React.ReactNode}){const[open,setOpen]=useState(false);return <C.Provider value={{open,setOpen}}>{children}</C.Provider>}export const useBooking=()=>useContext(C);
