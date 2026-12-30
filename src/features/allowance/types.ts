export interface CashoutResult {
  userId: string;
  pointsBefore: number;
  pointsConverted: number;
  pointsAfter: number;
  amountCents: number;
  ratePointsPerDollar: number;
}

export interface CashoutResponse {
  data: CashoutResult | null;
}
