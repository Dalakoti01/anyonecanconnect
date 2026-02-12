"use client";


import { SocketProvider } from "@/context/SocketContext";
import ReduxProvider from "@/redux/ReduxProvider";
import { Toaster } from "react-hot-toast";

export default function ClientProviders({ children }) {
  return (
    <ReduxProvider>
      <SocketProvider>
        <Toaster />
        {children}
        </SocketProvider>
    </ReduxProvider>
  );
}
