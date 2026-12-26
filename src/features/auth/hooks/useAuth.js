import { useContext, useEffect } from "react";
import { AuthContext } from "../AuthContext";
import { getMe, logout, login, register } from "../services/auth.api";

export const useAuth = () => {
  const { user, setUser, loading, setLoading } = useContext(AuthContext);

  const handleLogin = async ({ email, password }) => {
    setLoading(true);

    try {
      const data = await login({ email, password });
      setUser(data.user);
      return true;
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({ name, email, password }) => {
    setLoading(true);

    try {
      const data = await register({ name, email, password });
      setUser(data.user);
      return true;
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);

    try {
      await logout();
      setUser(null);
      return true;
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getMe();
        setUser(data.user);
      } catch (error) {
        if (error.response?.status === 401) {
          setUser(null);
        } else {
          console.error("Error fetching user:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    getAndSetUser();
  }, [setUser, setLoading]);

  return {
    user,
    loading,
    handleLogin,
    handleLogout,
    handleRegister,
  };
};
