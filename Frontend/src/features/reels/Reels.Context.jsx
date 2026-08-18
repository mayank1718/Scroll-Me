import { createContext, useState } from "react";

export const ReelContext = createContext();

export const ReelContextProvider = ({ children }) => {
  const [reelFeed, setReelFeed] = useState([]);
  const [loading, setLoading] = useState(false);
  const [myReel, setMyReel] = useState([]);
  const [comments, setComments] = useState([]);
  return (
    <ReelContext.Provider
      value={{
        setLoading,
        reelFeed,
        myReel,
        setMyReel,
        comments,
        setComments,
        setReelFeed,
        loading,
      }}>
      {children}
    </ReelContext.Provider>
  );
};
