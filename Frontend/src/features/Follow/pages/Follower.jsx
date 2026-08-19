import { UserRound } from "lucide-react";

const Follower = ({ followers, loading, handleFollow, following }) => {
  console.log(following);
  const followingIds = following.map((item) => item.followee._id.toString());

  return (
    <section>
      <h2 className="sr-only">Followers</h2>
      {loading ? (
        <p className="py-12 text-center text-sm text-zinc-500">
          Loading followers...
        </p>
      ) : followers.length === 0 ? (
        <p className="py-12 text-center text-sm text-zinc-500">
          You do not have any followers yet.
        </p>
      ) : (
        <div className="divide-y divide-zinc-900">
          {followers.map((item) => {
            const user = item.follower;
            const isFollowing = followingIds.includes(
              item.follower._id.toString(),
            );
            console.log(isFollowing);
            return (
              <div
                key={item._id || user._id}
                className="flex items-center gap-3 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-800 text-zinc-500">
                  {user.profilePic ? (
                    <img
                      src={user.profilePic}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={21} />
                  )}
                </div>
                <p className="font-medium text-zinc-100">{user.username}</p>
                <button
                  onClick={
                    !isFollowing ? () => handleFollow(item.follower._id) : null
                  }
                  className={`ml-auto text-white px-4 py-2 rounded-lg text-sm font-semibold transition ${
                    !isFollowing
                      ? "bg-sky-500 hover:bg-sky-600"
                      : "bg-zinc-800 hover:bg-zinc-700"
                  }`}>
                  {isFollowing ? "Following" : "Follow back"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Follower;
