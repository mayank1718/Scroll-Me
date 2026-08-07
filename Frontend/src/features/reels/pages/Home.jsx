import { Outlet } from "react-router-dom";
import HomeNav from "../components/HomeNav";
import BottomNav from "../components/BottomNav";

const Home = () => {
  return (
    <div className="h-screen overflow-hidden bg-black text-white">
      <div className="hidden lg:block">
        <HomeNav />
      </div>
      <Outlet />
      <BottomNav />
    </div>
  );
};

export default Home;
