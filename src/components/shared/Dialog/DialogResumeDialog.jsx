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
import { setUser } from "@/redux/authSlice";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";

const UpdateResumeDialog = ({ openResume, setOpenResume }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  const [loading, setLoading] = useState(false);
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
      return toast.error("Please select a resume file first");
    }

    const formData = new FormData();
    formData.append("resume", input.file);

    try {
      setLoading(true);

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
        // ✅ MERGE updated resume data into existing user
        dispatch(setUser({ ...user, ...res.data.user }));

        toast.success(res.data.message);
        setOpenResume(false);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "An error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={openResume} onOpenChange={setOpenResume}>
      <DialogContent
        className="sm:max-w-[425px]"
        onInteractOutside={() => setOpenResume(false)}
      >
        <DialogHeader>
          <DialogTitle>Edit Resume</DialogTitle>
          <DialogDescription>
            Update your resume here
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandler}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Resume</Label>
              <Input
                type="file"
                accept="application/pdf"
                onChange={changeFileHandler}
                className="col-span-3"
              />
            </div>
          </div>

          <DialogFooter>
            {loading ? (
              <Button disabled className="bg-gray-500">
                Saving...
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              </Button>
            ) : (
              <Button type="submit">Save changes</Button>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => setOpenResume(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateResumeDialog;
