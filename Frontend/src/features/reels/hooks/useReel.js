import { useContext } from "react";
import { ReelContext } from "../Reels.Context";
import {
  getComment,
  GetMyReel,
  getReel,
  likeReel,
  sendComment,
  unlikeReel,
  uploadReel,
} from "../services/reels.api";

export function useReel() {
  const Context = useContext(ReelContext);
  const {
    myReel,
    setMyReel,
    setLoading,
    reelFeed,
    setReelFeed,
    comments,
    setComments,
    loading,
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

  async function handleGetComment(reelId) {
    const data = await getComment({ reelId });
    setComments(data.comment);
  }

  async function handleSendComment(reelId, text) {
    console.log(reelId);
    console.log(text);
    const data = await sendComment({reelId, text} );
    console.log(data)
    setComments((prev) => [...prev, data.text]);
    handleGetComment(reelId)
  }

  return {
    getFeed,
    handleSendComment,
    comments,
    handleUnlikeReel,
    handleGetComment,
    handleLikeReel,
    handleGetMyReel,
    myReel,
    handleUploadReel,
    loading,
    reelFeed,
  };
}
