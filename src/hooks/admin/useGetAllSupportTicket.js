import { setAllSupportTicket } from '@/redux/adminSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux'

const useGetAllSupportTicket = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchAllSupportTicket = async () => {
        try {
            const res = await axios.get("/api/admin/allSupportTicket",{withCredentials : true});
            if(res.data.success){
                dispatch(setAllSupportTicket(res.data.allSupportTicket))
                toast.success(res.data.message)
            } else {
                toast.error(res.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong")
        }
    }
    fetchAllSupportTicket()
  },[dispatch])
}

export default useGetAllSupportTicket