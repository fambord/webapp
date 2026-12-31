import { apiClient } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/apiEndpoints";
import {
  RegisterUserRequest,
  RegisterUserResponse,
} from "@/features/auth/types";

export const authApi = {
  register: (data: RegisterUserRequest) =>
    apiClient.post<RegisterUserResponse>(API_ENDPOINTS.AUTH.REGISTER, data),
};
