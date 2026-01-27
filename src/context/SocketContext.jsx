"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import {
  increamentUnreadMessage,
  setOnlineUsers,
} from "@/redux/chatSlice";
import {
  addNotifications,
  increamentUnreadNotificationCount,
  setJobNotifications,
  setMessageNotifications,
} from "@/redux/rtnSlice";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user?._id || socketRef.current) return;

    console.log("🔌 Connecting socket on 5001 for:", user._id);

    socketRef.current = io("http://localhost:5001", {
      query: { userId: user._id },
      transports: ["websocket"],
      upgrade: false,
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("✅ Socket connected:", socket.id);
    });

    socket.on("getOnlineUsers", (onlineUsers) => {
      dispatch(setOnlineUsers(onlineUsers));
    });

    socket.on("notification", (notification) => {
      dispatch(increamentUnreadNotificationCount(notification.userId));
      dispatch(addNotifications(notification));

      if (notification.category === "Message") {
        dispatch(setMessageNotifications(notification));
        dispatch(increamentUnreadMessage(notification.userId));
      }

      if (notification.category === "Job") {
        dispatch(setJobNotifications(notification));
      }
    });

    socket.on("connect_error", (err) => {
      console.error("❌ Socket error:", err.message);
    });

    return () => {
      console.log("🔌 Socket disconnected");
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user?._id, dispatch]);

  return (
    <SocketContext.Provider value={socketRef}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const ctx = useContext(SocketContext);
  if (!ctx) {
    throw new Error("useSocket must be used inside SocketProvider");
  }
  return ctx;
};
