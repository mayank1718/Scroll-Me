import { NavLink } from "react-router-dom";
import { Clapperboard, Image, CirclePlus, UserRound } from "lucide-react";

const BottomNav = () => {
  const navClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
      isActive ? "text-white" : "text-zinc-500"
    }`;


  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-black/95 backdrop-blur-md lg:hidden">
        <div className="flex h-16 items-center justify-around">
          <NavLink to="/reels" className={navClass}>
            <Clapperboard size={24} strokeWidth={2} />
            <span className="text-[11px]">Reels</span>
          </NavLink>
          <NavLink to="/posts" className={navClass}>
            <Image size={24} strokeWidth={2} />
            <span className="text-[11px]">Posts</span>
          </NavLink>
          <label htmlFor="reel">
            <CirclePlus
              size={36}
              strokeWidth={2.2}
              className="text-white transition-transform duration-200 active:scale-90"
            />{" "}
          </label>
          <input
            accept="image/*,video/*"
            type="file"
            id="reel"
            hidden
          />
          <NavLink to="/profile" className={navClass}>
            <UserRound size={24} strokeWidth={2} />
            <span className="text-[11px]">Profile</span>
          </NavLink>
        </div>
      </nav>
    </>
  );
};

export default BottomNav;
