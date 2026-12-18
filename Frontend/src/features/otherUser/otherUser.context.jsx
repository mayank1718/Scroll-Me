import { createContext, useState } from "react";

export const OtherUserContext = createContext();

export const OtherUserContextProvider = ({ children }) => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  return (
    <OtherUserContext.Provider
      value={{ userData, setLoading, loading, setUserData }}>
      {children}
    </OtherUserContext.Provider>
  );
};
