import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Api, { Set_Access_token } from "../../api";

export const Register = createAsyncThunk('auth/register', async (userData,thunkAPI) => {
    try{
        const res = await Api.post('/signup',userData);
        const accessToken = res.data.access_token ?? res.data.token;
        if (typeof accessToken === "string" && accessToken) {
            Set_Access_token(accessToken);
        }
        console.log(res);
        return res.data;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data?.message)
    }
});

const signup_int = {
    data:null,
    loading:false,
    error:null,
};

export const Signup_slice = createSlice({
    name:"Sign_up",
    initialState :signup_int,
    reducers:{},
    extraReducers:(builder) =>{
        builder
        .addCase(Register.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(Register.fulfilled,(state,action)=>{
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(Register.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        })
    }
});

// The signin slices

export const Sign_in = createAsyncThunk('auth/signin',async (userData,thunkAPI) => {
     try{
        const res = await Api.post("/signin",userData);
        const refresh_token = res.data.access_token;
        Set_Access_token(refresh_token);
        return res.data;
     }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data?.message)
     }
});

const sign_in_int = {
    data :null,
    loading: false,
    error:null
};

export const SignIn_Slice = createSlice({
    name:"Sign_in",
    initialState:sign_in_int,
    reducers:{},
    extraReducers:(builder) =>{
        builder
        .addCase(Sign_in.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(Sign_in.fulfilled,(state,action)=>{
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(Sign_in.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        })
    }
})

