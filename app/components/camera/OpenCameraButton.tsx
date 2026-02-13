"use client";

type Props = {
  onClick: () => void;
};

export default function OpenCameraButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-xl bg-[#FFFC00] text-black font-bold hover:opacity-90"
    >
      📷 Open Camera
    </button>
  );
}
