"use client";

import { ReusableInput } from "@/modules/shared/component/CustomInputField";
import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import Setting from "@/modules/shared/assets/svgs/setting-4.svg";
import { chatMessages, dummyMessages } from "@/constants";
import { ChatBubble } from "@/components/ChatBubble";
import { ChatInput } from "@/modules/shared/component/ChatInput";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";

export const Messaging = () => {
  const [chat, setChat] = useState("");
  const [searchText, setSearchText] = useState("");
  const [messages, setMessages] = useState(dummyMessages);
  // const messagesEndRef = useRef<HTMLBoxElement | null>(null);
  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  // }, [messages]);

  const handleSend = () => {
    if (!chat.trim()) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: true,
      name: undefined,
      role: undefined,
      time: new Date().toISOString(),
      message: chat,
      profile: undefined,
      status: "sent",
    };

    setMessages((prev) => [...prev, newMessage]);
    setChat("");
  };

  return (
    <Box className="flex h-screen text-gray-800 overflow-hidden">
      <Typography>Messages</Typography>
      {/* <Box className="w-1/3 border-r rounded-tl-xl border-b border-gray-200 flex flex-col bg-white">

        <Box className="p-3 h-24 flex items-center gap-3 border-b border-gray-300">
          <ReusableInput
            variant="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            startAdornment={<SearchIcon fontSize="medium" />}
            endAdornment={<Setting fontSize="small" />}
            showDefaultAdornment={false}
            sx={{
              borderRadius: '20px',
              cursor: 'text',
            }}
          />

          <button className="w-8 h-7 cursor-pointer flex items-center justify-center bg-teal-700 text-white rounded-full">
            +
          </button>
        </Box>


        <Box className="flex-1 overflow-y-auto hide-scrollbar">
          {chatMessages?.map((chat, i: number) => (
            <Box
              key={`id-${i}`}
              className="px-3 py-4 w-full hover:bg-gray-200 cursor-pointer border-b border-b-gray-200 h-28"
            >
              <Box className="flex items-center gap-1">
                <Box className="flex justify-between">{chat.profile}</Box>
                <Box className="flex flex-col gap-1 w-full">
                  <Box className="flex justify-between items-center w-full">
                    <p className="font-semibold text-teal-700">{chat.name}</p>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </Box>
                  <Box className="flex justify-between gap-1 items-center">
                    <p className="text-xs text-gray-600 w-auto text-wrap whitespace-pre-wrap">
                      {chat.preview}
                    </p>
                    <Box className="flex flex-col items-end cursor-pointer">
                      {chat.unread && (
                        <span className="mt-1 text-xs flex items-center justify-center bg-teal-700 text-white px-2 py-0.5 h-6 w-6 rounded-full">
                          {chat.unread}
                        </span>
                      )}
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>


      <Box className="w-2/3 flex flex-col bg-gray-200">

        <Box className="flex items-center justify-between w-full bg-white pr-5">
          <Box className="flex p-3 items-center gap-3 ">
            <Box className="w-10 h-10 bg-gray-300 rounded-full mx-2"></Box>{' '}
            <Box className=" border-gray-300">
              <h2 className="font-semibold text-teal-700">Ms. Heather Morris</h2>
              <p className="text-xs text-gray-500 cursor-pointer">
                Click here to see group members
              </p>
            </Box>
          </Box>
          <Image
            src="/assets/svg/search.svg"
            alt="search"
            width={18}
            height={18}
            className="cursor-pointer"
          />
        </Box>


        <Box className="h-[calc(100vh-150px)] overflow-y-auto hide-scrollbar p-4 space-y-3">
          {messages?.map((msg) => (
            <ChatBubble
              key={msg.id}
              sender={msg.sender}
              name={msg.name}
              role={msg.role}
              time={msg.time}
              message={msg.message}
              profile={msg.profile}
              status={
                msg.status === 'waiting' ||
                msg.status === 'sent' ||
                msg.status === 'received' ||
                msg.status === 'read'
                  ? msg.status
                  : undefined
              }
            />
          ))}
          <Box ref={messagesEndRef} />
        </Box>


        <Box className="fixed bottom-5 w-full p-3 flex items-center gap-2">
          <ChatInput value={chat} onChange={(e) => setChat(e.target.value)} onSend={handleSend} />
        </Box>
      </Box> */}
    </Box>
  );
};
