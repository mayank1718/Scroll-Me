import { useContext } from "react";
import { ReelContext } from "../Reels.Context";
import { getReel, uploadReel } from "../services/reels.api";

export function useReel() {
  const Context = useContext(ReelContext);
  const { reel, setLoading, reelFeed, setReelFeed, loading, setReel } = Context;

  async function getFeed() {
    setLoading(true);
    const data = await getReel();
    setReelFeed(data.reels);
    setLoading(false);
  }

  async function handleUploadReel(file, caption) {
    setLoading(true);
    const data = await uploadReel(file, caption);
    setReelFeed((prev) => [data.reels, ...prev]);
    getFeed();
  }

  return {
    getFeed,
    handleUploadReel,
    setLoading,
    loading,
    reel,
    reelFeed,
    setReelFeed,
    setReel,
  };
}
