import { useEffect, useState } from "react";
import ReelCard from "../components/ReelCard";
import { useReel } from "../hooks/useReel";
import CommentBox from "../components/CommentBox";

const Reels = () => {
  const [showComment, setShowComment] = useState(false)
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

  const handleOpenComment = () => {
    setShowComment(true)
  }

  return (
    <div className="h-[calc(100vh-64px)] snap-y snap-mandatory overflow-y-auto scrollbar-none bg-black">
      {reelFeed.map((reel) => {
        return (
          <ReelCard like={like} key={reel._id} reel={reel} handleOpenComment={handleOpenComment} unlike={unlike} />
        );
      })}
      <div  className="absolute z-50 bottom-12 flex items-center w-full left-[50%] -translate-x-[50%] ">{showComment && <CommentBox setShowComment={setShowComment} />}</div>
    </div>
  );
};

export default Reels;
