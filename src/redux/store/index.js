import { configureStore } from "@reduxjs/toolkit";
import msgReducer from "../reducer/msgReducer";  // ✅ default import

const store=configureStore({
    reducer:{
        msg:msgReducer
    }
})

export default store