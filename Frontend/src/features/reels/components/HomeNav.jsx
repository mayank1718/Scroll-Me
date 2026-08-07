import { NavLink } from "react-router-dom";

const HomeNav = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <h1 className="text-xl font-bold tracking-tight">
          Scroll <span className="text-sky-600">Me</span>
        </h1>

        <div className="flex items-center gap-1 rounded-full bg-zinc-900 p-1">
          <NavLink
            to="/reels"
            className={({ isActive }) =>
              `rounded-full px-6 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white"
              }`
            }>
            Reels
          </NavLink>

          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `rounded-full px-6 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white"
              }`
            }>
            Posts
          </NavLink>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold">
            <img
              className="w-full rounded-full object-cover"
              src="https://plus.unsplash.com/premium_vector-1727955579176-073f1c85dcda?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt=""
            />
          </div>
          <h2>Test-user</h2>
        </div>
      </div>
    </nav>
  );
};

export default HomeNav;
