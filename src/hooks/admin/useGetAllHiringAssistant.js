import { setAllHiringAssistant } from '@/redux/adminSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux'

const useGetAllHiringAssistant = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchAllHiringAssistant = async () => {
        try {
            const res = await axios.get("/api/admin/allHiringAssistant",{withCredentials:true });
            if(res.data.success){
                dispatch(setAllHiringAssistant(res.data.allHiringAssistant));
                toast.success(res.data.message);
            }else {
                console.log(res.data.message);
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            
        }
    }
    fetchAllHiringAssistant()
    
  },[dispatch])
}

export default useGetAllHiringAssistant