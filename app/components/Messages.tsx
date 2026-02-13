"use client";
import { useEffect, useState } from "react";
import { db } from "@/app/login/firebase"; // تأكد من المسار
import { collection, query, orderBy, onSnapshot, doc, deleteDoc } from "firebase/firestore";

// 1. تعريف الـ Props الجديد
interface MessagesProps {
  roomId: string;
}

interface MessageType {
  id: string;
  text: string;
  type: string;
  timestamp: any;
  expiresAt?: number;
}

export default function Messages({ roomId }: MessagesProps) {
  const [messages, setMessages] = useState<MessageType[]>([]);

  // 2. جلب الرسائل لحظياً من Firebase
  useEffect(() => {
    if (!roomId) return;

    const q = query(
      collection(db, "chats", roomId, "messages"),
      orderBy("timestamp", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MessageType[]);
    });

    return () => unsubscribe();
  }, [roomId]);

  // 3. وظيفة حذف الرسالة السرية
  const deleteMessage = async (msgId: string) => {
    try {
      await deleteDoc(doc(db, "chats", roomId, "messages", msgId));
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4 custom-scrollbar">
      {messages.map((msg) => (
        <MessageItem 
          key={msg.id} 
          msg={msg} 
          onDelete={() => deleteMessage(msg.id)} 
        />
      ))}
    </div>
  );
}

// مكون فرعي لعرض الرسالة والعد التنازلي
function MessageItem({ msg, onDelete }: { msg: MessageType, onDelete: () => void }) {
  const isSecret = msg.type === "secret";
  const [timer, setTimer] = useState(10);

  useEffect(() => {
    if (isSecret) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            onDelete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isSecret]);

  return (
    <div className={`flex ${isSecret ? 'justify-center' : 'justify-start'}`}>
      <div className={`p-3 rounded-2xl max-w-[80%] transition-all ${
        isSecret 
        ? "bg-[#FFFC00] text-black font-bold shadow-lg" 
        : "bg-white/10 text-white"
      }`}>
        <p className="text-sm">{msg.text}</p>
        {isSecret && (
          <span className="text-[9px] block text-center mt-1 animate-pulse">
            تختفي خلال {timer} ثوانٍ 👻
          </span>
        )}
      </div>
    </div>
  );
}