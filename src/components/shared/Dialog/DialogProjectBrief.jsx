"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Button } from "../../ui/button";
import toast from "react-hot-toast";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "@/redux/chatSlice";

const DialogProjectBrief = ({ open, setOpen, selectedUser }) => {
  const dispatch = useDispatch();
  const { messages } = useSelector((store) => store.chat);
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState({
    title: "",
    description: "",
    delivarables: "",
    salary: "",
    duration: "",
    budgetType: "",
  });

  // ✅ FRONTEND VALIDATION
  const validateForm = () => {
    if (!input.title.trim()) {
      toast.error("Project title is required");
      return false;
    }

    if (!input.description.trim()) {
      toast.error("Project description is required");
      return false;
    }

    if (!input.delivarables.trim()) {
      toast.error("Deliverables are required");
      return false;
    }

    if (!input.duration) {
      toast.error("Timeline is required");
      return false;
    }

    if (!input.salary) {
      toast.error("Budget is required");
      return false;
    }

    if (!input.budgetType) {
      toast.error("Budget type is required");
      return false;
    }

    return true;
  };

  const submitProjectBrief = async () => {
    // ❌ STOP BEFORE BACKEND
    if (!validateForm()) return;

    try {
      setLoading(true);

      const body = {
        title: input.title,
        description: input.description,
        delivarables: input.delivarables,
        salary: input.salary,
        budgetType: input.budgetType,
        duration: input.duration,
      };

      const res = await axios.post(
        `/api/job/proposeJob/${selectedUser?._id}`,
        body,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setMessages([...messages, res.data.messageData]));
        setOpen(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="pb-3 border-b-2 border-slate-200">
            Create Project Brief
          </DialogTitle>

          <div className="flex flex-col gap-5 pt-5">
            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Project Title</h1>
              <Input
                value={input.title}
                onChange={(e) =>
                  setInput({ ...input, title: e.target.value })
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Project Description</h1>
              <Textarea
                value={input.description}
                onChange={(e) =>
                  setInput({ ...input, description: e.target.value })
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Delivarables</h1>
              <Textarea
                className="h-[200px]"
                value={input.delivarables}
                onChange={(e) =>
                  setInput({ ...input, delivarables: e.target.value })
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Timeline</h1>
              <Select
                value={input.duration}
                onValueChange={(value) =>
                  setInput((prev) => ({ ...prev, duration: value }))
                }
              >
                <SelectTrigger className="w-[460px]">
                  <SelectValue placeholder="Select Timeline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 week</SelectItem>
                  <SelectItem value="2">2 week</SelectItem>
                  <SelectItem value="3">3 week</SelectItem>
                  <SelectItem value="4">4 week</SelectItem>
                  <SelectItem value="5">5 week</SelectItem>
                  <SelectItem value="6">6 week</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Budget</h1>
              <Input
                value={input.salary}
                onChange={(e) =>
                  setInput({ ...input, salary: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-bold">Budget Type</h1>
            <Select
              value={input.budgetType}
              onValueChange={(value) =>
                setInput((prev) => ({ ...prev, budgetType: value }))
              }
            >
              <SelectTrigger className="w-[460px]">
                <SelectValue placeholder="Select Budget Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fixed">Fixed</SelectItem>
                <SelectItem value="hourly">Hourly</SelectItem>
                <SelectItem value="milestone">Milestone</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex justify-end">
              <div className="flex pt-3 gap-4">
                <Button className="cursor-pointer" onClick={() => setOpen(false)} variant="outline">
                  Close
                </Button>

                {loading ? (
                  <Button
                    variant="outline"
                    className="bg-blue-700 text-white hover:bg-blue-800 hover:text-white"
                  >
                    <Loader2 className="animate-spin mr-2 h-4 w-4" />
                    Please Wait ...
                  </Button>
                ) : (
                  <Button
                    onClick={submitProjectBrief}
                    className="bg-blue-700 cursor-pointer text-white hover:bg-blue-800 hover:text-white"
                    variant="outline"
                  >
                    Submit Brief
                  </Button>
                )}
              </div>
            </div>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default DialogProjectBrief;
