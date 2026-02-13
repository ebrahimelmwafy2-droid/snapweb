"use client"; // لازم يكون Component Client

import { useRouter } from "next/navigation";
import { PlusIcon } from "lucide-react"; // لو بتستخدم مكتبة الأيقونات اللي عندك

export default function CreateMomentButton() {
  const router = useRouter();

  const handleCreateMoment = () => {
    // 1. توليد ID عشوائي (في الحقيقة هتاخده من الداتابيز بعدين)
    const newId = Math.random().toString(36).substring(2, 9);
    
    // 2. الانتقال للمسار الديناميكي
    router.push(`/chat/${newId}`);
  };

  return (
    <button 
      onClick={handleCreateMoment}
      className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-full font-bold transition"
    >
      <PlusIcon size={20} />
      Create a New Moment
    </button>
  );
}