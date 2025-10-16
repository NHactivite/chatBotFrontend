"use client";
import { addAIMsg, setHistory } from "@/redux/reducer/msgReducer";
import { useSocket } from "@/socketProvider";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const MsgBox = () => {
  const { messages } = useSelector((state) => state.msg);
  const [streamBuffer, setStreamBuffer] = useState("");
  const [toolStatus, setToolStatus] = useState(null); // ✅ fixed
  const { socket } = useSocket();
  const dispatch = useDispatch();
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
    if (!socket) return;

    const handleAiChunk = (data) => {
      setStreamBuffer((prev) => prev + data.text);
    };

    const setInRedux = () => {
      if (streamBuffer) {
        dispatch(addAIMsg(streamBuffer));
      }
      setStreamBuffer("");
      setToolStatus(null); // clear tool status after response done
    };

    const addHistory = (data) => {
      dispatch(setHistory(data.history));
    };

    const toolCalling = (data) => {
      setToolStatus(`🔧 Using ${data.tool}...`);
    };

    socket.on("ai_chunk", handleAiChunk);
    socket.on("message_history", addHistory);
    socket.on("ai_done", setInRedux);
    socket.on("tool_status", toolCalling);

    return () => {
      socket.off("ai_chunk", handleAiChunk);
      socket.off("ai_done", setInRedux);
      socket.off("message_history", addHistory);
      socket.off("tool_status", toolCalling);
    };
  }, [socket, dispatch, streamBuffer,messages,toolStatus]);

  return (
    <div className="bg-gray-50 max-h-[85vh] min-h-[80vh] w-4xl p-5 rounded-md overflow-y-auto flex flex-col custom-scrollbar mt-5 ">
      {
      messages.map((msg, idx) => (
      
        <div
          key={idx}
          className={`p-2 rounded-lg max-w-[75%] my-1 ${
            msg.role === "human"
              ? "bg-gray-400 text-white self-end"
              : "bg-gray-300 text-black self-start"
          }`}
          style={{ whiteSpace: "pre-wrap" }}
        >
          {msg.role === "human" ? "😊 " : "🤖 "}
          {msg.content}
        </div>
        
      ))
    }
     
{
  messages.length<1?<div className="flex justify-center">
    <h1 className="text-2xl">
      start new chat
    </h1>
  </div>:null
}
      {toolStatus && (
        <div className="p-2 rounded-lg bg-green-400 text-black self-start animate-pulse">
          {toolStatus}
        </div>
      )}

      {/* 💬 Streaming AI response */}
      {streamBuffer && (
        <div
          className="p-2 rounded-lg bg-gray-200 text-black self-start"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {streamBuffer}
          <span className="animate-pulse">▌</span>
        </div>
      )}

      {/* Invisible scroll anchor */}
      <div ref={endRef} />
    </div>
  );
};

export default MsgBox;
