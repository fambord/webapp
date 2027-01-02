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

export interface AllowanceLedgerEntry {
  id: string;
  createdAt: string;
  userId: string;
  userFirstName: string;
  userAvatarUrl: string;
  pointsBefore: number;
  pointsConverted: number;
  pointsAfter: number;
  ratePointsPerDollar: number;
  amountCents: number;
}

export interface AllowanceLedgerResponse {
  count: number;
  data: AllowanceLedgerEntry[];
}
