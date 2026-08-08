import { useEffect, useRef, useState } from "react";

const ReelCard = ({ reel }) => {
  const videoRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

useEffect(() => {
  const video = videoRef.current;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (!isPaused) {
          video.play();
        }
      } else {
        video.pause();
      }
    },
    {
      threshold: 0.7,
    },
  );

  observer.observe(video);

  return () => observer.disconnect();
}, [isPaused]);

 const togglePlay = () => {
   const video = videoRef.current;

   if (video.paused) {
     video.play();
     setIsPaused(false);
   } else {
     video.pause();
     setIsPaused(true);
   }
 };

  return (
    <div className="flex h-[calc(100vh-64px)] w-full snap-start snap-always justify-center bg-black">
      {/* Reel Container */}
      <div className="relative h-full w-full overflow-hidden bg-zinc-900 lg:w-[40%]">
        {/* Video */}
        <video
          ref={videoRef}
          src={reel.reelUrl}
          loop
          playsInline
          onClick={togglePlay}
          className="h-full w-full object-cover"
        />
        {/* Dark Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

        <div
          className="
            absolute
            bottom-24
            right-3
            z-10
            flex
            flex-col
            items-center
            gap-5
          ">
          {/* Like */}
          <button className="flex flex-col items-center gap-1 text-white">
            <span
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                bg-black/40
                text-2xl
                backdrop-blur-md
              ">
              ♡
            </span>

            <span className="text-xs font-medium">10</span>
          </button>

          {/* Comment */}
          <button className="flex flex-col items-center gap-1 text-white">
            <span
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                bg-black/40
                text-xl
                backdrop-blur-md
              ">
              💬
            </span>

            <span className="text-xs font-medium">3</span>
          </button>

          {/* Share */}
          <button className="flex flex-col items-center gap-1 text-white">
            <span
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                bg-black/40
                text-xl
                backdrop-blur-md
              ">
              ↗
            </span>

            <span className="text-xs font-medium">Share</span>
          </button>
        </div>

        {/* =========================
            USER INFO
        ========================= */}

        <div
          className="
            absolute
            bottom-6
            left-4
            right-20
            z-20
            text-white
          ">
          {/* Profile */}
          <div className="mb-3 flex items-center gap-3">
            {/* Avatar */}
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-gradient-to-br
                from-purple-500
                via-pink-500
                to-orange-400
                font-bold
              "></div>

            {/* Username */}
            <span className="truncate text-sm font-semibold">
              @{reel.userId.username}
            </span>

            {/* Follow */}
            <button
              className="
                shrink-0
                rounded-md
                border
                border-white/60
                px-3
                py-1
                text-xs
                font-medium
                transition
                hover:bg-white
                hover:text-black
              ">
              Follow
            </button>
          </div>

          {/* Caption */}
          <p className="line-clamp-2 text-sm leading-5">{reel.caption}</p>
        </div>
      </div>
    </div>
  );
};

export default ReelCard;
