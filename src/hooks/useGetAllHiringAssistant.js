"use client";

import { setHiringAssistants } from "@/redux/authSlice";
import axios from "axios";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const useGetAllHiringAssistant = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchAllHiringAssistant = async () => {
      try {
        const res = await axios.get(`/api/client/getHiringAssistants`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setHiringAssistants(res.data.HiringAssistant));
          toast.success(res.data.message);
        } else {
          toast.error(res.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error("An error occurred while fetching hiring assistants");
      }
    };
    fetchAllHiringAssistant();
  }, [dispatch]);
};

export default useGetAllHiringAssistant;
