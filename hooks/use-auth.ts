import { useMutation, useQuery } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";
import type { LoginRequest, RegisterRequest } from "@/types/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await AuthService.login(data.email, data.password);
      // Set the token in cookies temporarily so getMe() can use it
      Cookies.set("access_token", response.access_token, { expires: 7 });
      const user = await AuthService.getMe();
      return { token: response.access_token, user };
    },
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      toast.success("Logged in successfully");
      router.push("/dashboard");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to login");
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterRequest) => AuthService.register(data),
    onSuccess: () => {
      toast.success("Registration successful. Please login.");
      router.push("/login");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to register");
    },
  });
}

export function useUser() {
  return useQuery({
    queryKey: ["user", "me"],
    queryFn: () => AuthService.getMe(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
