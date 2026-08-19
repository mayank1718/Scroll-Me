import { useContext } from "react";
import {
  followUser,
  getFollowData,
  unfollowUser,
} from "../services/follow.api";
import { FollowContext } from "../folllow.context";

export function useFollow() {
  const context = useContext(FollowContext);

  if (!context) {
    throw new Error("useFollow must be used inside FollowProvider");
  }

  const { followData, setFollowData, loading, setLoading } = context;

  const handleGetFollowData = async () => {
    setLoading(true);
    try {
      const data = await getFollowData();
      setFollowData({
        followers: data.followers || [],
        following: data.following || [],
        otherUsers: data.otherUsers || [],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (userId) => {
    await followUser(userId);
    await handleGetFollowData();
  };

    const handleUnfollow = async (userId) => {
    await unfollowUser(userId);
    await handleGetFollowData();
  };

  return {
    followData,
    loading,
    handleUnfollow,
    handleGetFollowData,
    handleFollow,
  };
}
