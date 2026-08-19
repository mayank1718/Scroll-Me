import { UserRound } from "lucide-react";

const Following = ({ following, loading, handleUnfollow }) => {
  return (
    <section aria-labelledby="following-heading">
      <h2 id="following-heading" className="sr-only">
        Following
      </h2>
      {loading ? (
        <p className="py-12 text-center text-sm text-zinc-500">
          Loading following...
        </p>
      ) : following.length === 0 ? (
        <p className="py-12 text-center text-sm text-zinc-500">
          You are not following anyone yet.
        </p>
      ) : (
        <div className="divide-y divide-zinc-900">
          {following.map((item) => {
            const user = item.followee || item;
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
                <button onClick={()=>handleUnfollow(item.followee._id)} className="ml-auto px-4 py-2 rounded-lg text-sm font-semibold transition bg-zinc-800 text-white hover:bg-zinc-700">
                  Unfollow
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Following;
