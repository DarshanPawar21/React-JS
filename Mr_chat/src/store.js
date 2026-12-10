import { configureStore } from "@reduxjs/toolkit";
import { SignIn_Slice, Signup_slice } from "./slices/login_slices/login";
const store = configureStore({
    reducer:{
        Regiter_slice : Signup_slice.reducer,
        Sign_in : SignIn_Slice.reducer
    },
});

export default store;

