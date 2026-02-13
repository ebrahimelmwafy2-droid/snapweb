"use client";

import { useState } from "react";
import { generateAvatar } from "@/app/lib/avatar";

type Props = {
  onSelect: (avatar: string) => void;
  onClose: () => void;
};

const AVATAR_SEEDS = [
  "cool",
  "smile",
  "hero",
  "ninja",
  "fun",
  "happy",
  "chill",
  "boss",
];

export default function AvatarPicker({ onSelect, onClose }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#111] rounded-2xl p-6 w-96">
        <h2 className="text-white font-bold text-lg mb-4">
          Choose your Avatar
        </h2>

        <div className="grid grid-cols-4 gap-4 mb-4">
          {AVATAR_SEEDS.map((seed) => {
            const avatar = generateAvatar(seed);

            return (
              <img
                key={seed}
                src={avatar}
                onClick={() => setSelected(avatar)}
                className={`w-16 h-16 rounded-full cursor-pointer border-2 ${
                  selected === avatar
                    ? "border-yellow-400"
                    : "border-transparent"
                }`}
              />
            );
          })}
        </div>

        <button
          disabled={!selected}
          onClick={() => {
            if (!selected) return;
            localStorage.setItem("avatar", selected);
            onSelect(selected);
            onClose();
          }}
          className="w-full py-2 rounded-xl bg-yellow-400 text-black font-bold disabled:opacity-50"
        >
          Save Avatar
        </button>

        <button
          onClick={onClose}
          className="w-full mt-2 text-sm text-white/40"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
