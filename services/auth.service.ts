import api from "@/lib/axios";
import type { LoginResponse, RegisterRequest, User } from "@/types/auth";

export const AuthService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);
    formData.append("grant_type", "password");

    const response = await api.post<LoginResponse>("/auth/login", formData, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    return response.data;
  },

  async register(data: RegisterRequest): Promise<User> {
    const response = await api.post<User>("/auth/register", data);
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await api.get<User>("/users/me");
    return response.data;
  },
};