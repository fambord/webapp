export interface AppSettings {
  id: string;
  pointsPerDollar: number;
  createdAt: string;
  updatedAt: string;
}

export type UpdateAppSettingsRequest = Partial<
  Pick<AppSettings, "pointsPerDollar">
>;
