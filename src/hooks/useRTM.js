"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increamentUnreadMessage,
  setMessages,
} from "@/redux/chatSlice";
import { useSocket } from "@/context/SocketContext";

const useRTM = (selectedUser) => {
  const dispatch = useDispatch();
  const socketRef = useSocket();
  const socket = socketRef.current;
  const { messages } = useSelector((store) => store.chat);
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage) => {
      dispatch(setMessages([...messages, newMessage]));

      // If chat is NOT open with sender → unread count
      if (selectedUser?._id !== newMessage.sendersId) {
        dispatch(increamentUnreadMessage(newMessage.sendersId));
      }
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, messages, selectedUser, dispatch, user?._id]);

  return null;
};

export default useRTM;
