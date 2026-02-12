"use client";

import useGetAllMessage from "@/hooks/useGetAllMessage";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import useRTM from "@/hooks/useRTM";
import { clearUnreadMessage } from "@/redux/chatSlice";
import { setSelectedProjectBrief } from "@/redux/jobSlice";
import { IndianRupee } from "lucide-react";
import DeclineJobProposal from "./Dialog/DeclineJobProposal";
import AcceptProposedJob from "./Dialog/AcceptProposedJob";
import UpdateProjectBrief from "./Dialog/UpdateProjectBrief";
import FreelancerAcceptBreif from "./Dialog/FreelancerAcceptBreif";

const MessageInside = ({ selectedUser }) => {
  useRTM(selectedUser);
  useGetAllMessage();
  const { messages } = useSelector((store) => store.chat);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const [declineProposal, setDeclineProposal] = useState(false);
  const [acceptProposal, setAcceptProposal] = useState(false);
  const [updateBrief, setUpdateBrief] = useState(false);
  const [acceptBreif, setAcceptBreif] = useState(false);
  const [messageId, setMessageId] = useState("");
  const [proposalId, setProposalId] = useState("");

  useEffect(() => {
    if (selectedUser) {
      dispatch(clearUnreadMessage(selectedUser._id)); // Clear unread messages when opening chat
    }
  }, [selectedUser, dispatch]);

  return (
    <div className="overflow-y-auto flex-1 p-4">
      <div className="flex flex-col w-full items-center justify-center gap-5">
        <Avatar className="w-10 h-10">
          <AvatarImage
            className="object-cover cursor-pointer rounded-full"
            src={selectedUser?.profile?.profilePhoto}
          />
          <AvatarFallback className="w-13 h-13 cursor-pointer">
            CN
          </AvatarFallback>
        </Avatar>
        <p className="font-bold cursor-pointer">{selectedUser?.username}</p>
        <Button variant="secondary" className="bg-slate-200 hover:bg-slate-400">
          View Profile
        </Button>
      </div>
      <div className="flex flex-col gap-3">
        {messages &&
          messages.map((msg) => {
            const isAnyBriefStatusNotSpecific = msg?.projectBrief?.some(
              (brief) => brief?.status !== "specific"
            );

            return (
              <div
                className={`flex ${
                  msg?.sendersId === user?._id ? "justify-end" : "justify-start"
                }`}
                key={msg._id}
              >
                <div
                  className={`p-2 rounded-lg break-words max-w-[70%] ${
                    msg?.sendersId === user?._id
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {/* Message text */}
                  <p>{msg?.message}</p>

                 {/* Project Brief Card */}
{msg?.projectBrief?.length > 0 &&
  msg.projectBrief.map((brief) => (
    <div
      key={brief._id}
      className="mt-4 p-4 bg-slate-50 rounded-xl shadow-sm border border-slate-300"
    >
      <h3 className="font-semibold text-xl mb-2 text-slate-900">
        {brief.title}
      </h3>

      <p className="text-slate-700 mb-3">
        {brief.description}
      </p>

      <div className="text-sm text-slate-600 mb-4 space-y-1">
        <p className="flex items-center gap-1">
          <span className="font-semibold text-slate-700">Salary:</span>
          <IndianRupee size={16} />
          {brief?.salary}
        </p>

        <p>
          <span className="font-semibold text-slate-700">Duration:</span>{" "}
          {brief?.applicationDeadline.split("T")[0]}
        </p>

        <p>
          <span className="font-semibold text-slate-700">Budget Type:</span>{" "}
          {brief?.budgetType}
        </p>

        <p>
          <span className="font-semibold text-slate-700">Deliverables:</span>{" "}
          {brief?.delivarables}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {msg?.sendersId === user?._id ? (
          <>
            <Button
              onClick={() => {
                setUpdateBrief(true);
                setProposalId(brief?._id);
                dispatch(setSelectedProjectBrief(brief));
              }}
              disabled={isAnyBriefStatusNotSpecific}
              className="bg-white border border-slate-400 text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              Edit Proposal
            </Button>

            <Button
              disabled={isAnyBriefStatusNotSpecific}
              onClick={() => {
                setDeclineProposal(true);
                setMessageId(msg._id);
              }}
              className="bg-red-500 hover:bg-red-600 text-white cursor-pointer"
            >
              Delete
            </Button>
          </>
        ) : (
          <>
            {user?._id === brief?.owner ? (
              <Button
                disabled={isAnyBriefStatusNotSpecific}
                onClick={() => {
                  setAcceptProposal(true);
                  setProposalId(brief?._id);
                  dispatch(setSelectedProjectBrief(brief));
                }}
                className="bg-green-600 hover:bg-green-700 text-white cursor-pointer"
              >
                Accept and Pay Advance
              </Button>
            ) : (
              <Button
                disabled={isAnyBriefStatusNotSpecific}
                onClick={() => {
                  setAcceptBreif(true);
                  dispatch(setSelectedProjectBrief(brief));
                }}
                className="bg-green-600 hover:bg-green-700 text-white cursor-pointer"
              >
                Accept Deal
              </Button>
            )}

            <Button
              disabled={isAnyBriefStatusNotSpecific}
              onClick={() => {
                setDeclineProposal(true);
                setMessageId(msg._id);
              }}
              className="bg-red-500 hover:bg-red-600 text-white cursor-pointer"
            >
              Decline
            </Button>
          </>
        )}
      </div>
    </div>
  ))}

                </div>
              </div>
            );
          })}
        <FreelancerAcceptBreif open={acceptBreif} setOpen={setAcceptBreif} />
        <AcceptProposedJob
          open={acceptProposal}
          setOpen={setAcceptProposal}
          messageId={proposalId}
        />
        <DeclineJobProposal
          messageId={messageId}
          open={declineProposal}
          setOpen={setDeclineProposal}
        />
        <UpdateProjectBrief
          selectedJob={proposalId}
          open={updateBrief}
          setOpen={setUpdateBrief}
        />
      </div>
    </div>
  );
};

export default MessageInside;
