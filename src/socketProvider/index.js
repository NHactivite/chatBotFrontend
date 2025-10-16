"use client"

import { createContext,useContext,useMemo,useState } from "react"
import { io } from "socket.io-client"

const SocketContext=createContext(null);

export const useSocket=()=>{
    return useContext(SocketContext)
}

function SocketProvider({ children }) {
    const [ready,setReady]=useState(false)

    const socket=useMemo(()=>{
        const URL= "http://127.0.0.1:8000";
        console.log("server run at:",URL);
        const s= io(URL,{
            transports:["websocket"],
            withCredentials:true,
            path: "/socket.io/", 
        })
        
    // s.on("connect", () => setReady(true));
    s.on("connect", () => console.log("connected") );
    s.on("disconnect", () => setReady(false));
     return s
    },[])
  return (
    <SocketContext.Provider value={{socket,ready,setReady}}>
        {children}
    </SocketContext.Provider>
  )
}

export default SocketProvider