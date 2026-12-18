import { useEffect, useState } from "react";
import ReelCard from "../components/ReelCard";
import { useReel } from "../hooks/useReel";
import CommentBox from "../components/CommentBox";
import { useFollow } from "../../Follow/hooks/useFollow";
import { useAuth } from "../../auth/hooks/useAuth";

const Reels = () => {
  const [showComment, setShowComment] = useState(false);
  const [selectedReel, setSelectedReel] = useState(null);
  const [text, setText] = useState("");
  const { followData, handleGetFollowData, handleFollow } = useFollow();
  const { user } = useAuth();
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
    handleGetFollowData();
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

  const sendComment = () => {
    handleSendComment(selectedReel._id, text);
    setText("");
  };
  const followingIds = followData.following.map((item) =>
    item.followee._id.toString(),
  );

  return (
    <div className="h-[calc(100vh-64px)] snap-y snap-mandatory overflow-y-auto scrollbar-none bg-black">
      {reelFeed.map((reel) => {
        const reelUserId = reel.userId._id.toString();
        const loggedInUserId = user._id?.toString();
        const isFollowing = reelUserId === loggedInUserId || followingIds.includes(reelUserId);
        return (
          <>
            <ReelCard
              isFollowing={isFollowing}
              like={like}
              key={reel._id}
              reel={reel}
              handleOpenComment={handleOpenComment}
              handleFollow={handleFollow}
              unlike={unlike}
              followingIds={followingIds}
            />
            <div className="absolute z-50 bottom-12 flex items-center w-full left-[50%] -translate-x-[50%] ">
              {showComment && selectedReel && (
                <CommentBox
                  key={reel._id}
                  setShowComment={setShowComment}
                  comments={comments}
                  text={text}
                  setText={setText}
                  sendComment={sendComment}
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
