"use client"
import {  addHumanMsg } from '@/redux/reducer/msgReducer'
import { useSocket } from '@/socketProvider'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {IoMdSend} from "react-icons/io"
function InputBox() {
  const [humanMsg, setHumMsg] = useState("")
  const dispatch = useDispatch()
  const {socket,setReady}=useSocket()

  const {currentId}=useSelector((state)=>state.msg)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!humanMsg.trim()) return
    
    dispatch(addHumanMsg(humanMsg))
    socket.emit("human_message", { message: humanMsg,threadId:currentId.id })
    setReady(true)
    setHumMsg("") // clear input
  }

  return (
    <div >
      <form onSubmit={handleSubmit} className='flex justify-center items-center'>
        <input
          placeholder="Type here"
          value={humanMsg}
          onChange={(e) => setHumMsg(e.target.value)}
          className="p-2 rounded-md w-3xl border-2 bg-gray-200"
        />
        <button type='submit' className='ml-2 text-3xl hover:cursor-pointer text-gray-200'><IoMdSend/></button>
      </form>
    </div>
  )
}

export default InputBox
