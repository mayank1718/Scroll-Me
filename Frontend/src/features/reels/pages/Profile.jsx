import {
  Settings,
  Grid3X3,
  Bookmark,
  UserRoundPlus,
  UserRound,
  ArrowLeft,
} from "lucide-react";
import { useReel } from "../hooks/useReel";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { useEffect } from "react";
import { useFollow } from "../../Follow/hooks/useFollow";

export default function Profile() {
  const navigate = useNavigate();
  const { myReel, handleGetMyReel } = useReel();
  const { followData, handleGetFollowData } = useFollow();
  useEffect(() => {
    handleGetMyReel();
    handleGetFollowData();
  }, []);
  const { user } = useAuth();
  const username = user?.username || "Guest";
  return (
    <div className="min-h-screen bg-black/15 text-slate-200">
      {/* Header */}
      <div className="mx-auto max-w-3xl px-4 py-6">
        <button
          onClick={() => navigate("/reels")}
          aria-label="Go back to reels">
          <ArrowLeft size={22} />
        </button>
        {/* Top bar */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-xl font-bold">{username}</h1>

          <button className="rounded-full p-2 hover:bg-zinc-800 cursor-pointer transition-all ease-in duration-300 active:scale-95 ">
            <Settings size={22} />
          </button>
        </div>

        {/* Profile info */}
        <div className="flex gap-6">
          {/* Profile picture */}
          <div className="shrink-0 w-15 h-15 rounded-full border-2 flex items-center justify-center">
            {user?.profilePic ? (
              <img
                src={user.profilePic}
                alt="profile"
                className="h-24 w-24 rounded-full object-cover
                         ring-2 bg-gray-700 p-0.5"
              />
            ) : (
              <UserRound size={28} />
            )}
          </div>

          {/* Stats + buttons */}
          <div className="flex-1">
            <div className="mb-5 flex justify-between text-center">
              <div className="cursor-pointer">
                <p className="font-bold">{myReel.length}</p>
                <p className="text-sm text-zinc-400">Posts</p>
              </div>

              <div
                onClick={() => {
                  navigate("/follow");
                }}
                className="cursor-pointer">
                <p className="font-bold">{followData.followers.length}</p>
                <p className="text-sm text-zinc-400">Followers</p>
              </div>

              <div
                onClick={() => {
                  navigate("/follow");
                }}
                className="cursor-pointer">
                <p className="font-bold">{followData.following.length}</p>
                <p className="text-sm text-zinc-400">Following</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                className="flex-1 cursor-pointer rounded-lg bg-white py-2
                                 text-sm font-semibold text-black
                                 hover:bg-zinc-200">
                Edit Profile
              </button>

              <button
                className="rounded-lg bg-zinc-800 px-4
                                 hover:bg-zinc-700 cursor-pointer">
                <UserRoundPlus size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-5">
          <h2 className="font-semibold">{username}</h2>
          <p className="mt-1 text-sm text-zinc-300">
            {user?.bio ? user.bio : "Write about your-self"}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-zinc-800">
        <div className="mx-auto flex max-w-3xl justify-center">
          <button
            className="flex w-32 items-center justify-center
                             gap-2 border-t-2 border-white py-4">
            <Grid3X3 size={18} />
            <span className="text-xs">POSTS</span>
          </button>

          <button
            className="flex w-32 items-center justify-center
                             gap-2 py-4 text-zinc-500">
            <Bookmark size={18} />
            <span className="text-xs">SAVED</span>
          </button>
        </div>
      </div>

      {/* Posts grid */}
      <div className="mx-auto grid max-w-3xl grid-cols-3 gap-1 mb-5">
        {myReel.map((reel, index) => (
          <div
            key={index}
            className="aspect-auto overflow-hidden bg-zinc-900 rounded-xl">
            <video
              onClick={() => {
                navigate("/play-my-reel");
              }}
              className="w-full h-fit"
              src={reel.reelUrl}></video>
          </div>
        ))}
      </div>
    </div>
  );
}
