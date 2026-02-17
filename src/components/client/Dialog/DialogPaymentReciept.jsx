"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { Button } from "../../ui/button";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useSelector } from "react-redux";
import { Loader2 } from "lucide-react";

const DialogPaymentReciept = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { selectedPayment } = useSelector((store) => store.payment);

  const submitHandler = async () => {
    if (!selectedPayment?._id) {
      toast.error("Payment not selected");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "/api/payment/paymentRecieptDemand",
        { paymentId: selectedPayment?._id },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setOpen(false);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md w-full p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-lg font-semibold">
            Request Payment Receipt
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 text-sm text-slate-600 text-center">
          Are you sure you want to request a payment receipt for this
          transaction?
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <Button
            onClick={submitHandler}
            disabled={loading}
            className="cursor-pointer w-full bg-green-600 hover:bg-green-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" />
                Please wait...
              </>
            ) : (
              "Yes, Request Receipt"
            )}
          </Button>

          <Button
            onClick={() => setOpen(false)}
            variant="outline"
            className="cursor-pointer w-full"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DialogPaymentReciept;
