import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users:[],
}

export const chatSlice = createSlice({
    name : 'ChatSlice',
    initialState,
    reducers :{
        loadUsers:(state,action) => {
            state.users = action.payload
        }
    }
})

export const {loadUsers} = chatSlice.actions;
export default chatSlice.reducer;