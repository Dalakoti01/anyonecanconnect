"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  Key,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";

export default function ChangePasswordPage() {
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
    >
      <PageHeader
        title="Change Password"
        description="Update your account security credentials."
        icon={Lock}
      />

      <div className="max-w-xl">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Password Updated!
              </h3>
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                {
                  label: "Current Password",
                  show: showOld,
                  setShow: setShowOld,
                  icon: Key,
                },
                {
                  label: "New Password",
                  show: showNew,
                  setShow: setShowNew,
                  icon: Lock,
                },
                {
                  label: "Confirm Password",
                  show: showConfirm,
                  setShow: setShowConfirm,
                  icon: Lock,
                },
              ].map((field, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium mb-2">
                    {field.label}
                  </label>
                  <div className="relative">
                    <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={field.show ? "text" : "password"}
                      className="w-full pl-10 pr-12 py-3 bg-gray-50 rounded-xl focus:ring-4 focus:ring-primary/10 outline-none"
                      placeholder={field.label}
                    />
                    <button
                      type="button"
                      onClick={() => field.setShow(!field.show)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                    >
                      {field.show ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-primary text-white rounded-xl hover:bg-primary-dark disabled:opacity-70 cursor-pointer"
              >
                {isLoading ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
}
