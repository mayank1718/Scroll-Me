import { useCallback, useContext } from "react";
import { OtherUserContext } from "../otherUser.context";
import { getOtherUserData } from "../services/otherUser.service";

export const useOtherUser = () => {
  const Context = useContext(OtherUserContext);
  const { userData, setLoading, loading, setUserData } = Context;
  const handleGetOtherUser = useCallback(async (userId) => {
    setLoading(true);
    const res = await getOtherUserData(userId);
    setUserData(res.data);
    setLoading(false);
  }, []);
  return { userData, handleGetOtherUser, loading };
};
