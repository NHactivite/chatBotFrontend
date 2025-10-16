"use client"

import { addCurrentId, addThreadIds, resetChat, setThreadIds } from "@/redux/reducer/msgReducer";
import { useSocket } from "@/socketProvider";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { v4 as uuidv4 } from "uuid";
 
function Sidebar() {
  const dispatch=useDispatch()
  const {socket,ready,setReady}=useSocket()
  const {threadIds,currentId}=useSelector((state)=>state.msg)
  const id=currentId.id
    const handleNewChat = async () => {
    setReady(false)
    const newChatId = uuidv4(); // generate unique ID
    dispatch(resetChat())
    currentId.check?null:ready && dispatch(addThreadIds(id))
    dispatch(addCurrentId({id:newChatId,check:false}))
    }

    const handleHistory=({id})=>{
      currentId.check?null:ready && dispatch(addThreadIds(currentId.id))
      dispatch(resetChat())
    
      dispatch(addCurrentId({id:id,check:true}))
      
     socket.emit("message_history",{threadId:id})
    }
useEffect(()=>{
    socket.emit("OldThreads_history")

    const setOldThreds=(data)=>{
     dispatch(setThreadIds(data.threads))
      
    }
    
    socket.on("threads_history",setOldThreds)
    return()=>{
      socket.off("threads_history")
    }
},[])

    
  return (
       <div className='bg-gray-300 min-w-80 rounded-md h-[85vh] grid overflow-y-auto custom-scrollbar'>
        <div >
        <div className="m-3">  
            <h1 className="font-bold text-2xl">My conversation</h1>
            <button onClick={handleNewChat} className="mt-5 bg-gray-200 p-1 px-2 rounded-md hover:cursor-pointer">New Chat</button>
          </div>
        </div>
        <div className=" row-span-4">
          {
          threadIds.slice().reverse().map((i,idx)=>(
                <p onClick={()=>handleHistory({id:i})}  key={idx} className="bg-gray-400 min-h-20 rounded-md p-2 m-2 ">{i}</p>
            )) 
          }
        </div>
       </div>
  )
}

export default Sidebar