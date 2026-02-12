"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const UpdatePhotoDialog = ({ openPhoto, setOpenPhoto }) => {
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    file: null,
  });

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!input.file) {
      return toast.error("Please select a file first");
    }

    const formData = new FormData();
    formData.append("profilePhoto", input.file);

    try {
      dispatch(setLoading(true));

      const res = await axios.post(
        "/api/user/updateFiles",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        // ✅ MERGE updated fields into existing user
        dispatch(setUser({ ...user, ...res.data.user }));

        toast.success(res.data.message);
        setOpenPhoto(false);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "An error occurred"
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <Dialog open={openPhoto} onOpenChange={setOpenPhoto}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Profile Photo</DialogTitle>
          <DialogDescription>
            Update your profile photo here
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandler}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Profile Photo</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="col-span-3"
              />
            </div>
          </div>

          <DialogFooter>
            {loading ? (
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </Button>
            ) : (
              <Button type="submit">Update</Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePhotoDialog;
