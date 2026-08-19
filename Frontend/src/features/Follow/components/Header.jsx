import { ArrowLeft, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = ({ activeTab, setActiveTab, followerCount, followingCount }) => {
  const navigate = useNavigate();

  return (
    <header className="border-b border-zinc-800 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto max-w-2xl px-4">
        <div className="flex h-16 items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="rounded-full p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Users size={19} className="text-sky-400" />
            <h1 className="text-lg font-semibold tracking-tight">
              Connections
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-2">
          {[
            { key: "followers", label: "Followers", count: followerCount },
            { key: "following", label: "Following", count: followingCount },
          ].map((tab) => (
            <button
              type="button"
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`border-b-2 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "border-sky-400 text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-200"
              }`}>
              {tab.label}{" "}
              <span className="ml-1 text-zinc-500">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
