import { apiClient } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/apiEndpoints";
import {
  AppSettings,
  UpdateAppSettingsRequest,
} from "@/features/settings/types";

export const settingsApi = {
  getSettings: () => apiClient.get<AppSettings>(API_ENDPOINTS.SETTINGS.GET),
  updateSettings: (settings: UpdateAppSettingsRequest) =>
    apiClient.patch<AppSettings>(API_ENDPOINTS.SETTINGS.UPDATE, settings),
};
