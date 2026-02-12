"use client"
import { setFreelancersJobs } from '@/redux/jobSlice';
import axios from 'axios';
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllAcceptedJobs = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchAllAcceptedJobs = async () => {
      try {
        const res = await axios.get(
          `/api/application/getAcceptedJobs`,
          { withCredentials: true }
        )

        // ✅ Always update store (even if empty)
        dispatch(setFreelancersJobs(res.data.applications || []))

      } catch (error) {
        console.log(error)

        // ✅ VERY IMPORTANT: Clear stale data on error
        dispatch(setFreelancersJobs([]))
      }
    }

    fetchAllAcceptedJobs()
  }, [dispatch])
}

export default useGetAllAcceptedJobs
