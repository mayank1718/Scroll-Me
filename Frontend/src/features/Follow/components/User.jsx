import React from "react";
import { UserRound } from "lucide-react";


const User = ({ item, user }) => {
  return (
    <div key={item._id || user._id} className="flex items-center gap-3 py-4">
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
      <span className="ml-auto text-xs text-zinc-500">Following</span>
    </div>
  );
};

export default User;
