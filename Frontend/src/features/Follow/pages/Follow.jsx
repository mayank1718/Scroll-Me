import { useEffect, useState } from "react";
import Header from "../components/Header";
import Follower from "./Follower";
import Following from "./Following";
import { UserRound, UserRoundPlus } from "lucide-react";
import { useFollow } from "../hooks/useFollow";

const Follow = () => {
  const [activeTab, setActiveTab] = useState("followers");
  const {
    followData,
    loading,
    handleGetFollowData,
    handleFollow,
    handleUnfollow,
  } = useFollow();

  useEffect(() => {
    handleGetFollowData();
  }, []);

  return (
    <main className="min-h-screen bg-black text-zinc-200">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        followerCount={followData.followers.length}
        followingCount={followData.following.length}
      />
      <div className="mx-auto max-w-2xl px-4 pb-12">
        {activeTab === "followers" ? (
          <Follower
            followers={followData.followers}
            activeTab={activeTab}
            following={followData.following}
            loading={loading}
            handleFollow={handleFollow}
          />
        ) : (
          <Following
            following={followData.following}
            activeTab={activeTab}
            handleUnfollow={handleUnfollow}
            loading={loading}
          />
        )}

        <section className="mt-8 border-t border-zinc-800 pt-6">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Discover people
          </h2>
          <div className="divide-y divide-zinc-900">
            {followData.otherUsers.map((user) => (
              <div key={user._id} className="flex items-center gap-3 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-500">
                  <UserRound size={21} />
                </div>
                <p className="font-medium text-zinc-100">{user.username}</p>
                <button
                  onClick={() => handleFollow(user._id)}
                  className="ml-auto flex items-center gap-2 rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-black hover:bg-sky-400">
                  <UserRoundPlus size={15} /> Follow
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Follow;
