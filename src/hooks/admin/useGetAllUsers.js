import { setAllPlatformUsers } from "@/redux/adminSlice";
import axios from "axios";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const useGetAllUsers = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        const res = await axios.get("/api/admin/getAllUsers", {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setAllPlatformUsers(res.data.users || []));
          toast.success("Users fetched successfully");
        } else {
          toast.error(res.data.message || "Failed to fetch users");
        }
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || "Failed to fetch users");
      }
    };
    fetchAllUsers();
  }, [dispatch]);
};

export default useGetAllUsers;
