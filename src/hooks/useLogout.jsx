import { useAuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
  const { dispatch } = useAuthContext();
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/logout`,
        {},
        {
          withCredentials: true,
        }
      );
    } catch (err) {
      console.error(err);
    }
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  return { logout };
};
