import { TaskCategory, TaskFrequency } from "@/features/tasks/types";

export interface BaseApprovalResponse {
  approvalId: string;
  approvalStatus: string;
  approvedById: string;
  approvedByAvatarUrl: string;
  approvedAt: Date;
  completedAt: Date;
  userId: string;
  userFirstName: string;
  userAvatarUrl: string;
  taskId: string;
  taskSequenceNumber: number;
  taskTitle: string;
  taskDescription: string;
  taskCategory: TaskCategory;
  taskFrequency: TaskFrequency;
  taskPointValue: number;
  pointsPossible: number;
  pointsAwarded: number;
  note: string;
}

export interface ApprovalsResponse {
  count: number;
  data: BaseApprovalResponse[];
}
