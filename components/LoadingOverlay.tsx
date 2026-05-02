"use client";

import Image from "next/image";

interface LoadingOverlayProps {
  message?: string;
}

export default function LoadingOverlay({ message = "Processing your book..." }: LoadingOverlayProps) {
  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-white">
        <div className="loading-shadow">
          <div className="w-20 h-20 relative">
            <Image
              src="/images/loader.png"
              alt="Loading"
              fill
              className="loading-animation object-contain"
            />
          </div>
          <h2 className="loading-title">{message}</h2>
        </div>
      </div>
    </div>
  );
}
