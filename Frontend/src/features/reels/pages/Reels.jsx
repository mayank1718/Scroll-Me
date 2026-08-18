import { useEffect, useState } from "react";
import ReelCard from "../components/ReelCard";
import { useReel } from "../hooks/useReel";
import CommentBox from "../components/CommentBox";

const Reels = () => {
  const [showComment, setShowComment] = useState(false);
  const [selectedReel, setSelectedReel] = useState(null);
  const [text, setText] = useState("");
  const {
    getFeed,
    reelFeed,
    loading,
    handleLikeReel,
    handleUnlikeReel,
    handleGetComment,
    handleSendComment,
    comments,
  } = useReel();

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

  const handleOpenComment = (reel) => {
    setShowComment(true);
    setSelectedReel(reel);
    handleGetComment(reel._id);
  };

  const sendComment = ()=>{
    handleSendComment(selectedReel._id, text)
    setText("")
  }

  return (
    <div className="h-[calc(100vh-64px)] snap-y snap-mandatory overflow-y-auto scrollbar-none bg-black">
      {reelFeed.map((reel) => {
        return (
          <>
            <ReelCard
              like={like}
              key={reel._id}
              reel={reel}
              handleOpenComment={handleOpenComment}
              unlike={unlike}
            />
            <div className="absolute z-50 bottom-12 flex items-center w-full left-[50%] -translate-x-[50%] ">
              {showComment && selectedReel && (
                <CommentBox
                  key={reel._id}
                  setShowComment={setShowComment}
                  comments={comments}
                  text={text}
                  setText={setText}
                  sendComment = {sendComment}
                />
              )}
            </div>
          </>
        );
      })}
    </div>
  );
};

export default Reels;
