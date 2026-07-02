import api from "@/lib/axios";
import type { User } from "@/types/auth";
import type { OrganizationUser } from "@/types/user";

export const UserService = {
  async getMe(): Promise<User> {
    const response = await api.get<User>("/users/me");
    return response.data;
  },

  async getOrganizationUsers(): Promise<OrganizationUser[]> {
    const response = await api.get<OrganizationUser[]>("/users/organization-users");
    return response.data;
  },
};