import { setAdminDashboard } from "@/redux/adminSlice";
import axios from "axios";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const useGetAdminDashboard = () => {
  const dispatch = useDispatch();
  useEffect(() => {
const fetchAdminDashboard = async () => {
      try {
        const res = await axios.get("/api/admin/adminDashboard", {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setAdminDashboard(res.data.adminDashboard));
          toast.success("Admin dashboard data fetched successfully");
        } else {
          console.log(res.data.message);
          toast.error("Failed to fetch admin dashboard data");
        }
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch admin dashboard data");
      }
    }
    fetchAdminDashboard();
  },[dispatch])
    
  
};

export default useGetAdminDashboard;
