"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    video.play().catch(() => {
      setHasStarted(false);
    });
  };

  const handleEnded = () => {
    setHasStarted(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg border border-gray-200 bg-black aspect-video">
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        controls={hasStarted}
        playsInline
        preload="metadata"
        poster="/images/aboutpage/about_video_thumbnail.jpg"
        onPlay={() => setHasStarted(true)}
        onEnded={handleEnded}
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!hasStarted && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play SkillKwiz video"
          className="group absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00418d]/60"
        >
          <span className="w-20 h-20 md:w-24 md:h-24 bg-[#00418d] rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#003370]">
            <Play className="w-9 h-9 md:w-11 md:h-11 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
