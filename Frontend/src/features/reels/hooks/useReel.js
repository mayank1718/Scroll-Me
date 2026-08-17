import { useContext, useEffect } from "react";
import { ReelContext } from "../Reels.Context";
import {
  GetMyReel,
  getReel,
  likeReel,
  unlikeReel,
  uploadReel,
} from "../services/reels.api";

export function useReel() {
  const Context = useContext(ReelContext);
  const {
    reel,
    myReel,
    setMyReel,
    setLoading,
    reelFeed,
    setReelFeed,
    loading,
    setReel,
  } = Context;

  async function getFeed() {
    setLoading(true);
    const data = await getReel();
    setReelFeed(data.result);
    setLoading(false);
  }

  async function handleUploadReel(file, caption) {
    setLoading(true);
    const data = await uploadReel(file, caption);
    setReelFeed((prev) => [data.reels, ...prev]);
    getFeed();
  }

  async function handleGetMyReel() {
    setLoading(true);
    const data = await GetMyReel();
    setMyReel(data.myReel);
    setLoading(false);
  }

  async function handleLikeReel({ reelId }) {
    await likeReel({ reelId });
    getFeed();
  }

   async function handleUnlikeReel({ reelId }) {
     await unlikeReel({ reelId });
     getFeed();
   }

  return {
    getFeed,
    handleUnlikeReel,
    handleLikeReel,
    handleGetMyReel,
    myReel,
    handleUploadReel,
    loading,
    reel,
    reelFeed,
  };
}
