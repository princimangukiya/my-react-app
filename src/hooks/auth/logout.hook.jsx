import { useNavigate } from "react-router-dom";

export const useLogoutHook = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return { logout };
};
