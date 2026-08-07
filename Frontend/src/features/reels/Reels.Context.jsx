import { createContext, useState } from "react";

export const ReelContext = createContext();

export const ReelContextProvider = ({ children }) => {
  const [reel, setReel] = useState(null);
  const [reelFeed, setReelFeed] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <ReelContext.Provider
      value={{ reel, setLoading, reelFeed, setReelFeed, loading, setReel }}>
      {children}
    </ReelContext.Provider>
  );
};
