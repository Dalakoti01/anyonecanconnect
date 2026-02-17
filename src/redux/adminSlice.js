import { createSlice } from "@reduxjs/toolkit";

const adminSlice = createSlice({
    name : "admin",
    initialState : {
        allPlatformUsers : [],
        allMentors : [],
        loading : false,
        adminDashboard : {},
        allHiringAssistant : [],
        allSupportTicket : [],
        allPaymentTransaction : []
    },
    reducers : {
        setAllPlatformUsers : (state,action) => {
            state.allPlatformUsers = action.payload;
        },
        setAdminLoading : (state,action) => {
            state.loading = action.payload;
        },
        setAdminDashboard : (state,action) => {
            state.adminDashboard = action.payload;
        },
        setAllMentors : (state,action) => {
            state.allMentors = action.payload;
        },
        setAllHiringAssistant : (state,action) => {
            state.allHiringAssistant = action.payload;
        },
        setAllSupportTicket : (state,action) => {
            state.allSupportTicket = action.payload
        },
        setAllPaymentTransaction : (state,action) => {
            state.allPaymentTransaction = action.payload
        }
    }           

})

export const { setAllPlatformUsers,setAdminLoading,setAdminDashboard,setAllMentors ,setAllHiringAssistant,setAllSupportTicket,setAllPaymentTransaction} = adminSlice.actions;
export default adminSlice.reducer;