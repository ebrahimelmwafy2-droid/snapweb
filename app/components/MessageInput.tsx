"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { db, auth } from "@/app/login/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Ghost } from "lucide-react";

interface MessageInputProps {
  roomId: string;
}

export default function MessageInput({ roomId }: MessageInputProps) {
  const [mounted, setMounted] = useState(false);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSecret, setIsSecret] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSendText = async () => {
    const cleanText = text.trim();
    if (!cleanText || !roomId || !auth.currentUser) return;

    try {
      setLoading(true);

      await addDoc(collection(db, "chats", roomId, "messages"), {
        text: cleanText,
        senderId: auth.currentUser.uid,
        senderName: auth.currentUser.displayName || "User",
        type: isSecret ? "secret" : "text",
        timestamp: serverTimestamp(),
        expiresAt: isSecret ? Date.now() + 10000 : null,
      });

      setText("");
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="fixed bottom-0 left-0 right-0 z-[99999] pointer-events-auto">
      <div className="max-w-4xl mx-auto px-4 pb-4">
        <div className="flex flex-col gap-2">

          {/* Secret Mode Button */}
          <button
            onClick={() => setIsSecret(!isSecret)}
            className={`flex items-center gap-2 self-start px-4 py-1.5 rounded-full text-[10px] font-bold transition-all ${
              isSecret
                ? "bg-[#FFFC00] text-black shadow-[0_0_15px_rgba(255,252,0,0.4)]"
                : "bg-white/5 text-white/40 hover:bg-white/10"
            }`}
          >
            <Ghost size={14} className={isSecret ? "animate-pulse" : ""} />
            {isSecret ? "SECRET MODE ON" : "START A SECRET CHAT"}
          </button>

          {/* Input Box */}
          <div
            dir="rtl"
            className={`flex items-center gap-3 p-2 rounded-3xl border backdrop-blur-md ${
              isSecret
                ? "bg-[#FFFC00]/10 border-[#FFFC00]/50"
                : "bg-[#1a1c22] border-white/5"
            }`}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                isSecret
                  ? "اكتب رسالة ستختفي بعد 10 ثوانٍ..."
                  : "اكتب رسالة..."
              }
              disabled={loading}
              className="flex-1 bg-transparent border-none outline-none text-white text-sm px-4 disabled:opacity-50"
            />

            <button
              type="button"
              onClick={handleSendText}
              disabled={loading || !text.trim()}
              className={`px-6 py-2 rounded-full font-bold text-xs uppercase transition-all ${
                isSecret
                  ? "bg-[#FFFC00] text-black hover:scale-105"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {loading ? "..." : "إرسال"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
