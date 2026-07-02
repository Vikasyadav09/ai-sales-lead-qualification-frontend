import api from "@/lib/axios";
import type { User } from "@/types/auth";
import type { ProfileSettings, SecuritySettings } from "@/types/settings";

export const SettingsService = {
  async getProfile(): Promise<User> {
    const response = await api.get<User>("/users/me");
    return response.data;
  },

  async updateProfile(data: ProfileSettings): Promise<User> {
    const response = await api.put<User>("/users/me", data);
    return response.data;
  },

  async changePassword(data: SecuritySettings): Promise<void> {
    await api.put("/users/me/password", data);
  },
};