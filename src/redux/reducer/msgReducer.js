
import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  loading: false,
  // ✅ REPLACED humanMsg and aiMsg with a single 'messages' array
  messages: [],
  threadIds: [],
  currentId: {
    id: uuidv4(),
    check: false,
  },
};

const msgSlice = createSlice({
  name: "msg",
  initialState,
  reducers: {
    addHumanMsg: (state, action) => {
      // Push a complete message object
      state.messages.push({ role: "human", content: action.payload });
    },
    addAIMsg: (state, action) => {
      // Push a complete message object
      state.messages.push({ role: "ai", content: action.payload });
    },
    setHistory: (state, action) => {
      // The payload is already in the correct format, just filter out tool messages
      state.messages = action.payload.filter(
        (msg) => msg.role === "human" || msg.role === "ai" && msg.content.length>1
      );
    },
    resetChat: (state) => {
      // Simpler reset
      state.messages = [];
    },
    // ... other reducers like addThreadIds, addCurrentId, etc. remain the same
    addThreadIds: (state, action) => {
      state.threadIds.push(action.payload);
    },
    setThreadIds: (state, action) => {
      state.threadIds.push(...action.payload);
    },
    addCurrentId: (state, action) => {
      state.currentId = action.payload;
    },
  },
});

export const {
  addHumanMsg,
  addAIMsg,
  addCurrentId,
  addThreadIds,
  resetChat,
  setHistory,
  setThreadIds,
} = msgSlice.actions;

export default msgSlice.reducer;