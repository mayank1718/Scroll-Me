import { Routes, Route } from "react-router-dom";
import Reels from "./features/reels/pages/Reels";
import Home from "./features/reels/pages/Home";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import UploadReel from "./features/reels/models/UploadReel";
import Profile from "./features/reels/pages/Profile";
import UploadPost from "./features/reels/models/UploadReel";
import Follow from "./features/Follow/pages/Follow";
import OtherUser from "./features/otherUser/pages/OtherUser";

export function AppRouter() {
  return (
    <Routes>
      {/* Protected Home Routes */}
      <Route
        path="/"
        element={
          <Protected>
            <Home />
          </Protected>
        }>
        {/* / */}
        <Route index element={<Reels />} />

        {/* /reels */}
        <Route path="reels" element={<Reels />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="/upload-reel" element={<UploadReel />} />
      <Route
        path="/follow"
        element={
          <Protected>
            <Follow />
          </Protected>
        }
      />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* other user data */}
      <Route path="/other-user/:userId" element={<OtherUser />} />
    </Routes>
  );
}
