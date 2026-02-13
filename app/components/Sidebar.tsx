"use client";

import { useState, useEffect } from "react";
import { db, auth } from "@/app/login/firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import Link from "next/link";

// زرار الأفاتار
import CreateAvatarButton from "./avatar/CreateaNewAvatar";
// Avatar Picker
import AvatarPicker from "./avatar/AvatarPicker";

// نوع الشات
interface ChatType {
  id: string;
  name?: string;
}

export default function Sidebar() {
  const [chats, setChats] = useState<ChatType[]>([]);
  const [loading, setLoading] = useState(false);

  // Avatar state
  const [avatar, setAvatar] = useState<string | null>(null);
  const [openAvatarPicker, setOpenAvatarPicker] = useState(false);

  const router = useRouter();

  // تحميل الشاتات
  useEffect(() => {
    const q = query(collection(db, "chats"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setChats(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as { name?: string }),
        }))
      );
    });

    return () => unsubscribe();
  }, []);

  // تحميل الأفاتار من localStorage
  useEffect(() => {
    const savedAvatar = localStorage.getItem("avatar");
    if (savedAvatar) setAvatar(savedAvatar);
  }, []);

  // إنشاء روم جديد
  const createRoom = async () => {
    if (!auth.currentUser) return;

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, "chats"), {
        createdAt: serverTimestamp(),
        createdBy: auth.currentUser.uid,
        name: `Moment by ${auth.currentUser.displayName || "User"}`,
      });

      router.push(`/chat/${docRef.id}`);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-80 h-screen bg-[#111] border-r border-white/5 flex flex-col">
      {/* Header */}
      <div className="flex flex-col gap-4 p-4 border-b border-white/5">
        <h1 className="text-[#FFFC00] text-3xl font-black italic tracking-tighter">
          MOMENT
        </h1>

        {/* Create Moment */}
        <button
          onClick={createRoom}
          disabled={loading}
          className="w-full py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-white/60 hover:bg-[#FFFC00] hover:text-black transition-all"
        >
          {loading ? "Creating..." : "+ Create a New Moment"}
        </button>

        {/* Create Avatar */}
        <CreateAvatarButton
          onClick={() => setOpenAvatarPicker(true)}
        />
      </div>

      {/* Chats List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {chats.map((chat) => (
          <Link
            key={chat.id}
            href={`/chat/${chat.id}`}
            className="block p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/10 group"
          >
            <div className="flex items-center gap-3">
              {/* Avatar */}
              {avatar ? (
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-10 h-10 rounded-full bg-white"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-yellow-600 flex items-center justify-center font-bold text-black text-xs">
                  {chat.name?.charAt(0) || "M"}
                </div>
              )}

              <div className="truncate">
                <h3 className="text-white text-sm font-semibold group-hover:text-[#FFFC00] truncate">
                  {chat.name || "Unnamed Moment"}
                </h3>
                <p className="text-white/40 text-[9px] uppercase">
                  Tap to open chat
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Avatar Picker Modal */}
      {openAvatarPicker && (
        <AvatarPicker
          onSelect={(selectedAvatar) => {
            localStorage.setItem("avatar", selectedAvatar);
            setAvatar(selectedAvatar);
          }}
          onClose={() => setOpenAvatarPicker(false)}
        />
      )}
    </div>
  );
}
