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
    /**
     * 🔒 SOCKET FEATURE FLAG
     * - Disabled on Vercel free
     * - Enabled later when socket server exists
     */
    if (
      process.env.NEXT_PUBLIC_ENABLE_SOCKET !== "true" ||
      !user?._id ||
      socketRef.current
    ) {
      return;
    }

    console.log(
      "🔌 Connecting socket for user:",
      user._id,
      "→",
      process.env.NEXT_PUBLIC_SOCKET_URL
    );

    socketRef.current = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
      query: { userId: user._id },
      transports: ["websocket"], // no polling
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
      console.error("❌ Socket connection error:", err.message);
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
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used inside SocketProvider");
  }
  return context;
};
