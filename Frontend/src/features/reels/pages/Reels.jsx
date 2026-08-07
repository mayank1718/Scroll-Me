import { useEffect } from "react";
import ReelCard from "../components/ReelCard";
import { useReel } from "../hooks/useReel";

const Reels = () => {
  const { getFeed, reelFeed } = useReel();

  useEffect(() => {
    getFeed();
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] snap-y snap-mandatory overflow-y-auto scrollbar-none bg-black">
      {reelFeed.map((reel) => {
        console.log(reel);
        return <ReelCard reel={reel} />;
      })}
    </div>
  );
};

export default Reels;
