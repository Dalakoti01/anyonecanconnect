import { setAllPaymentTransaction } from '@/redux/adminSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux'

const useGetAllPaymentTransaction = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        const fetchAllPaymentTransaction = async () => {
            try {
                const res = await axios.get('/api/admin/allPaymentTransaction',{withCredentials : true});
                if(res.data.success){
                    dispatch(setAllPaymentTransaction(res.data.allPaymentTransaction || []));
                    toast.success(res.data.message)
                } else {
                    toast.error(res.data.message)
                }
            } catch (error) {
                console.log(error);
                toast.error("Something Went Wrong")
            }
        }
        fetchAllPaymentTransaction()
    },[dispatch])
}

export default useGetAllPaymentTransaction