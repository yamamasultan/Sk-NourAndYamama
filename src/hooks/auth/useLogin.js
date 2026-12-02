import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/auth/login";
import { useAuthStore } from "../../store/authStore";

export function useLogin() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data, variables) => {
      const token =
        data?.token ||
        data?.accessToken ||
        data?.data?.token ||
        data?.data?.accessToken ||
        null;

      const user = data?.user || data?.data?.user || data || null;
      const remember = Boolean(variables?.remember);

      if (token) {
        if (remember) {
          localStorage.setItem("skillink_token", token);
          sessionStorage.removeItem("skillink_token");
        } else {
          sessionStorage.setItem("skillink_token", token);
          localStorage.removeItem("skillink_token");
        }
      }

      if (typeof setAuth === "function") {
        setAuth({ user, token, remember });
      }

      navigate("/", { replace: true });
    },
  });
}