import User from "../components/User";

const Following = ({ following, loading }) => {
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
            return <User key={item._id} user={user} item={item} />;
          })}
        </div>
      )}
    </section>
  );
};

export default Following;
