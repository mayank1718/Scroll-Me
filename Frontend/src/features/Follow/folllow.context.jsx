import { useState, createContext } from "react";

export const FollowContext = createContext()

export function FollowProvider({ children }) {
  const [followData, setFollowData] = useState({
    followers: [],
    following: [],
    otherUsers: [],
  });
  const [loading, setLoading] = useState(false);

  return (
    <FollowContext.Provider
      value={{ followData, setFollowData, loading, setLoading }}>
      {children}
    </FollowContext.Provider>
  );
}
