import { createContext, useState } from "react";

export const ReelContext = createContext();

export const ReelContextProvider = ({ children }) => {
  const [reel, setReel] = useState(null);
  const [reelFeed, setReelFeed] = useState([]);
  const [loading, setLoading] = useState(false);
  const [myReel, setMyReel] = useState([]);

  return (
    <ReelContext.Provider
      value={{
        reel,
        setLoading,
        reelFeed,
        myReel,
        setMyReel,
        setReelFeed,
        loading,
        setReel,
      }}>
      {children}
    </ReelContext.Provider>
  );
};
