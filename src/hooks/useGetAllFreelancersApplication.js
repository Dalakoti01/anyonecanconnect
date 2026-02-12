"use client"

import { setAllApplications } from '@/redux/applicationSlice';
import axios from 'axios';
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllFreelancersApplication = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchAllApplications = async () => {
      try {
        const res = await axios.get(
          `/api/application/getAppliedJobs`,
          { withCredentials: true }
        )

        // ✅ Always update Redux (even if empty)
        dispatch(setAllApplications(res.data.applications || []))

      } catch (error) {
        console.log(error)

        // ✅ Clear stale data if request fails
        dispatch(setAllApplications([]))
      }
    }

    fetchAllApplications()
  }, [dispatch])
}

export default useGetAllFreelancersApplication
