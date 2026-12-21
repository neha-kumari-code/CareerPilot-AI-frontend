import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { logout } from "../services/auth.api";
import { login } from "../services/auth.api";
import { register } from "../services/auth.api";

// hook manages both state and api
export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    const data = await login(email, password);
    setUser(data.user);
    setLoading(false);
  };
  const handleLogout = async () => {
    setLoading(true);
    const data = await logout();
    setUser(null);
    setLoading(false);
  };
  const handleRegister = async ({ email, password }) => {
    setLoading(true);
    const data = await login(email, password);
    setUser(data.user);
    setLoading(false);
  };

  return { user, loading, handleLogin, handleLogout, handleRegister };
};
