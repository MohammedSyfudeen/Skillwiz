"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HeroBackgroundVideoProps {
  src?: string;
  poster?: string;
}

export default function HeroBackgroundVideo({
  src = "/images/homepage/banner_video.mp4",
  poster = "/images/homepage/banner_video_poster.jpg",
}: HeroBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      setIsReady(true);
    }

    video.play().catch(() => {
      // Keep the crisp poster image visible if autoplay is blocked.
    });
  }, []);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden bg-[#001242]"
      aria-hidden="true"
    >
      {/* Always-visible deep blue poster layer prevents any white flash */}
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Video fades in only after frames are ready to decode */}
      <video
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setIsReady(true)}
        onPlaying={() => setIsReady(true)}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
