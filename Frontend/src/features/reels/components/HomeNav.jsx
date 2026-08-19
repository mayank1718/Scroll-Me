import { Navigate, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { UserRound } from "lucide-react";

const HomeNav = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <h1 className="text-xl font-bold tracking-tight">
          Scroll <span className="text-sky-600">Me</span>
        </h1>
        <div className="flex items-center gap-1 rounded-full bg-zinc-900 p-1">
          <NavLink
            to="/upload-reel"
            className={({ isActive }) =>
              `rounded-full px-6 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white"
              }`
            }>
            Upload post
          </NavLink>
        </div>
        <div
          onClick={() => navigate("/profile")}
          className="flex cursor-pointer gap-2 items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold">
            {user?.profilePic ? (
              <img
                className="w-full rounded-full object-cover"
                src={user?.profilePic || ""}
                alt=""
              />
            ) : (
              <UserRound size={22} />
            )}
          </div>
          <h2> {user.username} </h2>
        </div>
      </div>
    </nav>
  );
};
export default HomeNav;
