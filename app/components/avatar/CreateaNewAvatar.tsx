"use client";

type Props = {
  onClick: () => void;
};

export default function CreateAvatarButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl bg-yellow-400 text-black font-bold py-2 hover:bg-yellow-300 transition"
    >
      🎭 Create a New Avatar
    </button>
  );
}
