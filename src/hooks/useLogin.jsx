import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import axios from "axios";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { dispatch } = useAuthContext();

  const login = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/login`,
        form,
        {
          withCredentials: true,
        }
      );
      dispatch({ type: "LOGIN", payload: res.data.user });
      return res.data.user;
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
