import { AuthContext } from "../Auth.context";
import { useContext, useEffect } from "react";
import { getMe, login, logout, register } from "../services/auth.api";

export const useAuth = () => {
  const Context = useContext(AuthContext);
  const { loading, setLoading, user, setUser } = Context;

  const handleLogin = async ({ username, password }) => {
    setLoading(true);
    try {
      const response = await login({ username, password });
      setUser(response.user);
      return true
    } catch (err) {
      console.log(err);
      return false
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    setLoading(true);
    try {
      const response = await register({ username, email, password });
      setUser(response.user);
      return true
    } catch (err) {
      console.log(err);
      return false
    } finally {
      setLoading(false);
    }
  };

  const handleGet = async () => {
    setLoading(true);

    try {
      const response = await getMe();
      setUser(response.user);
      return true
    } catch (err) {
      console.log(err);
      return false
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      setUser(null);
      return true
    } catch (err) {
      console.log(err);
      return false
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGet();
  },[])

  return {
    loading,
    setLoading,
    user,
    setUser,
    handleGet,
    handleLogin,
    handleRegister,
    handleLogout,
  };
};
