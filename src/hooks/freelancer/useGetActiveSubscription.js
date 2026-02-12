import { setActiveSubscription } from '@/redux/authSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';

const useGetActiveSubscription = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        const fetchActiveSubscription = async () => {
            try {
                const res = await axios.get('/api/freelancer/getSubscriptionDetails', { withCredentials: true });

                if(res.data.success) {
                    dispatch(setActiveSubscription(res.data.subscription));
                    toast.success(res.data.message || "Subscription details fetched successfully");
                } else{
                    console.log("No active subscription found");
                    toast.error(res.data.message || "No active subscription found");
                }
            } catch (error) {
                console.log(error);
                toast.error("Failed to fetch subscription details");
            }
        }
        fetchActiveSubscription()
    },[dispatch])
}

export default useGetActiveSubscription