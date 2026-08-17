import { useEffect } from "react";
import ReelCard from "../components/ReelCard";
import { useReel } from "../hooks/useReel";

const Reels = () => {
  const { getFeed, reelFeed, loading, handleLikeReel, handleUnlikeReel } =
    useReel();

  useEffect(() => {
    getFeed();
  }, []);

  if (loading) {
    return (
      <main className="h-screen w-full bg-slate-950 flex justify-center items-center text-3xl text-slate-200">
        {" "}
        <h1>Reel loading, please wait...</h1>{" "}
      </main>
    );
  }

  const like = (reelId) => {
    handleLikeReel({ reelId });
  };
  const unlike = (reelId) => {
    handleUnlikeReel({ reelId });
  };
  return (
    <div className="h-[calc(100vh-64px)] snap-y snap-mandatory overflow-y-auto scrollbar-none bg-black">
      {reelFeed.map((reel) => {
        return <ReelCard like={like} key={reel._id} reel={reel} unlike={unlike} />;
      })}
    </div>
  );
};

export default Reels;
