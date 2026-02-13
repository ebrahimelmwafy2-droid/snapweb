"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { useParams } from "next/navigation";

import Sidebar from "@/app/components/Sidebar";
import ChatHeader from "@/app/components/ChatHeader";
import Messages from "@/app/components/Messages";
import MessageInput from "@/app/components/MessageInput";

import Camera from "@/app/components/camera/Camera";
import OpenCameraButton from "@/app/components/camera/OpenCameraButton";

export default function PrivateChatPage() {
  const { id } = useParams<{ id: string }>();
  const roomId = id;

  const [openCamera, setOpenCamera] = useState(false);

  return (
    <div className="h-screen flex bg-[#0b0e14] bg-[radial-gradient(circle_at_top,_#1e293b,_#0b0e14)] text-white overflow-hidden p-2 md:p-4">
      
      {/* Sidebar */}
      <aside className="hidden lg:flex w-80 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] flex-col overflow-hidden shadow-2xl">
        <Sidebar />
      </aside>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] shadow-2xl relative ml-0 lg:ml-4">
        
        <ChatHeader roomId={roomId} />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-2 pb-32 custom-scrollbar">
          <Messages roomId={roomId} />
        </div>

        {/* Camera Button فقط */}
        <div className="p-6">
          <OpenCameraButton onClick={() => setOpenCamera(true)} />
        </div>

        {/* Camera Preview */}
        {openCamera && (
          <Camera onClose={() => setOpenCamera(false)} />
        )}

      </main>

      {/* ✅ MessageInput لازم يكون هنا فقط */}
      {roomId && <MessageInput roomId={roomId} />}
    </div>
  );
}
