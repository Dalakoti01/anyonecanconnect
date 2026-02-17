import { setAllMentors } from '@/redux/adminSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux'

const useGetAllMentors = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        const fetchAllMentors = async () => {
            try {
                const res = await axios.get('/api/admin/allMentors',{withCredentials:true});
                if(res.data.success){
                    dispatch(setAllMentors(res.data.allMentors));
                    toast.success("Mentors fetched successfully")
                }else{
                    toast.error(res.data.message || "Failed to fetch mentors")
                }
            } catch (error) {
                console.log(error);
                toast.error("Failed to fetch mentors")
            }
        }
        fetchAllMentors()
    },[dispatch])
}

export default useGetAllMentors