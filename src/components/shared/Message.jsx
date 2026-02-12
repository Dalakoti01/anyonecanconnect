"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { MessageCircleCode, Plus, Search, Trash2 } from "lucide-react";
import MessageInside from "./MessageInside";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import axios from "axios";
import {
  setSelectedUser,
} from "@/redux/authSlice";
import { setMessages } from "@/redux/chatSlice";
import { clearMessageNotifications } from "@/redux/rtnSlice";
import useGetAllClients from "@/hooks/useGetAllClients";
import ChatAddDialog from "./Dialog/ChatAddDialog";
import DialogProjectBrief from "./Dialog/DialogProjectBrief";
import DialogClientsChat from "./Dialog/DialogClientsChat";
import DialogFreelancerChat from "./Dialog/DialogFreelancerChat";

const Message = () => {

    const dispatch = useDispatch();


  useEffect(() => {
  // Clear selected user when message page opens
  dispatch(setSelectedUser(null));
  dispatch(setMessages([]));

  return () => {
    // Also clear when leaving the page
    dispatch(setSelectedUser(null));
    dispatch(setMessages([]));
  };
}, [dispatch]);

  useGetAllClients();

  const [addToChat, setAddToChat] = useState(false);
  const [textMessage, setTextMessage] = useState("");
  const [freelancersChat, setFreelancersChat] = useState(false);
  const [clientsChat, setClientsChat] = useState(false);
  const [otherUserId, setOtherUserId] = useState("");
  const [projectBrief, setProjectBrief] = useState(false);
  const [searchItem, setSearchItem] = useState("");


  const { user, userContacts, selectedUser, messagingClients } = useSelector(
    (store) => store.auth,
  );
  const { unreadMessage, messages } = useSelector((store) => store.chat);

  const seenIds = new Set();
  const filteredUserContacts = userContacts
    ?.filter((contacts) => {
      const fullName = contacts?.fullName?.toLowerCase() || "";
      return fullName.includes(searchItem.toLowerCase());
    })
    .filter((contact) => {
      if (seenIds.has(contact._id)) return false;
      seenIds.add(contact._id);
      return true;
    });

  const sendMessageHandler = async (e) => {
    try {
      e.preventDefault();

      const res = await axios.post(
        `/api/message/sendMessage/${selectedUser?._id}`,
        { message: textMessage },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        },
      );

      if (res.data.success) {
        dispatch(setMessages([...messages, res.data.newMessage]));
        setTextMessage("");
      } else {
        toast.error("Failed to send message");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <div className="h-full w-full pt-5">
      <div className="flex w-full pb-[100px] bg-[#F5F5F5] p-5 h-full">
        {/* LEFT SIDEBAR */}
        <div className="w-[300px] bg-white shadow-2x rounded-lg px-4 border-r border-gray-300 overflow-y-auto">
          <div className="flex mt-5 justify-between">
            <h1 className="font-bold text-xl">Message</h1>
            <Plus
              onClick={() => setAddToChat(true)}
              className={`${
                user?.role === "freelancer"
                  ? "hidden"
                  : "text-blue-700 cursor-pointer"
              }`}
            />
          </div>

          <ChatAddDialog open={addToChat} setOpen={setAddToChat} />

          <div className="relative mt-5 w-full mb-5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <Input
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
              className="pl-10"
              placeholder="Search Conversations"
            />
          </div>

          {user?.role === "client" ? (
            <div>
              {filteredUserContacts?.map((user) => (
                <div
                  key={user._id}
                  className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg cursor-pointer"
                  onClick={() => {
                    dispatch(setSelectedUser(user));
                    dispatch(clearMessageNotifications(user._id));
                  }}
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      className="object-cover rounded-full"
                      src={user?.profile?.profilePhoto}
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <p className="font-bold">{user?.fullName}</p>
                  </div>

                  <Trash2
                    onClick={() => {
                      setClientsChat(true);
                      setOtherUserId(user._id);
                    }}
                    className="cursor-pointer"
                  />

                  {unreadMessage[user._id] > 0 && (
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                      {unreadMessage[user._id]}
                    </span>
                  )}
                </div>
              ))}

              <DialogClientsChat
                open={clientsChat}
                setOpen={setClientsChat}
                otherUserId={otherUserId}
              />
            </div>
          ) : (
            <div>
              {messagingClients?.map((client) => (
                <div
                  key={client._id}
                  className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg cursor-pointer"
                  onClick={() => dispatch(setSelectedUser(client))}
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      className="object-cover rounded-full"
                      src={client?.profile?.profilePhoto}
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <p className="font-bold">{client?.fullName}</p>
                  </div>

                  <Trash2
                    onClick={() => {
                      setFreelancersChat(true);
                      setOtherUserId(client._id);
                    }}
                    className="cursor-pointer"
                  />

                  {unreadMessage[client._id] > 0 && (
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                      {unreadMessage[client._id]}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <DialogFreelancerChat
          open={freelancersChat}
          setOpen={setFreelancersChat}
          otherUserId={otherUserId}
        />

        {/* CHAT AREA */}
        <div className="flex-1 bg-white shadow-2x rounded-lg flex flex-col h-screen">
          {selectedUser ? (
            <div className="flex flex-col h-full">
              <div className="p-4 border-b flex items-center gap-4 shadow-md">
                <Avatar className="w-14 h-14">
                  <AvatarImage
                    className="object-cover rounded-full"
                    src={selectedUser?.profile?.profilePhoto}
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <p className="font-semibold text-lg">
                  {selectedUser?.username}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto">
                <MessageInside selectedUser={selectedUser} />
              </div>

              <div className="p-4 border-t">
                <form onSubmit={sendMessageHandler} className="flex gap-4">
                  <Input
                    className="flex-1"
                    placeholder="Type a message..."
                    value={textMessage}
                    onChange={(e) => setTextMessage(e.target.value)}
                  />
                  <Button className = "cursor-pointer" variant="outline" type="submit">Send</Button>
                </form>
              </div>

              <Button
                onClick={() => setProjectBrief(true)}
                className="mb-10 cursor-pointer ml-5 w-[200px] bg-green-600 text-white hover:bg-green-700"
              >
                Add Project Brief <Plus size={30} />
              </Button>

              <DialogProjectBrief
                selectedUser={selectedUser}
                open={projectBrief}
                setOpen={setProjectBrief}
              />
            </div>
          ) : (
            <div className="flex flex-col h-full justify-center items-center text-gray-600">
              <MessageCircleCode className="w-24 h-24 text-gray-400" />
              <p className="font-bold text-lg">Your Messages</p>
              <p className="text-sm">Send a message to start a chat</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
