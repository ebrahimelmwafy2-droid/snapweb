"use client";

import { useEffect, useRef, useState } from "react";

// ✅ تعريف الـ props
type CameraProps = {
  onClose: () => void;
};

export default function Camera({ onClose }: CameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        setStream(mediaStream);

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        setError("Camera access denied or unavailable");
      }
    };

    startCamera();

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  if (error) {
    return (
      <div className="p-4 text-red-400 text-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full rounded-2xl bg-black"
      />

      <button
        onClick={onClose}
        className="absolute top-2 right-2 bg-black/60 text-white px-3 py-1 rounded-xl text-sm"
      >
        ✕ Close
      </button>
    </div>
  );
}
