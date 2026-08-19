import { UserRound } from "lucide-react";
import User from "../components/User";

const Follower = ({ followers, loading }) => {
 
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
            return <User key={item._id} user={user} item={item} />;
          })}
        </div>
      )}
    </section>
  );
};

export default Follower;
