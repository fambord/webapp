import { TaskCategory, TaskFrequency } from "@/features/tasks/types";
import { z } from "zod";

export const taskListSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  pointValue: z.coerce
    .number<number>()
    .min(0, "Point Value must be a positive number")
    .max(100, "Point Value must be less than 100"),
  category: z.enum(TaskCategory),
  frequency: z.enum(TaskFrequency),
  note: z.string().optional(),
  assignedUserIds: z.array(z.string()),
});
