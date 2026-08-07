import {  useContext } from "react";
import { ReelContext } from "../Reels.Context";
import { getReel } from "../services/reels.api";

export function useReel() {
  const Context = useContext(ReelContext);
  const { reel, setLoading, reelFeed, setReelFeed, loading, setReel } = Context;
  
  async function getFeed() {
    const data = await getReel();
    setReelFeed(data.reels)
    console.log(reelFeed);
  }

  return {
    getFeed,
    setLoading,
    loading,
    reel,
    reelFeed,
    setReelFeed,
    setReel,
  };
}
