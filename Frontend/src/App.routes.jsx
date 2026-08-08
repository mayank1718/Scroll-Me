import { Routes, Route } from "react-router-dom";
import Reels from "./features/reels/pages/Reels";
import Home from "./features/reels/pages/Home";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import UploadReel from "./features/reels/models/UploadReel";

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
      </Route>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/upload-reel" element={<UploadReel />} />

      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
