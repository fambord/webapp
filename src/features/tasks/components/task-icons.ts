import { TaskCategory, TaskFrequency } from "@/features/tasks/types";
import {
  ActivityIcon,
  Calendar1Icon,
  CalendarDaysIcon,
  CalendarRangeIcon,
  CalendarSyncIcon,
  GraduationCapIcon,
  HandMetalIcon,
  HeartHandshakeIcon,
  HomeIcon,
  type LucideIcon,
  Repeat2Icon,
  ShieldQuestionIcon,
  TrendingUpIcon,
  UserStarIcon,
} from "lucide-react";

export const taskCategoryIcons: Record<TaskCategory, LucideIcon> = {
  [TaskCategory.Personal]: UserStarIcon,
  [TaskCategory.Academic]: GraduationCapIcon,
  [TaskCategory.Household]: HomeIcon,
  [TaskCategory.Friendly]: HeartHandshakeIcon,
  [TaskCategory.Helpful]: HandMetalIcon,
  [TaskCategory.Improvement]: TrendingUpIcon,
  [TaskCategory.Fitness]: ActivityIcon,
  [TaskCategory.Other]: ShieldQuestionIcon,
};

export const taskFrequencyIcons: Record<TaskFrequency, LucideIcon> = {
  [TaskFrequency.Once]: Calendar1Icon,
  [TaskFrequency.Daily]: CalendarDaysIcon,
  [TaskFrequency.Weekly]: CalendarRangeIcon,
  [TaskFrequency.Monthly]: CalendarSyncIcon,
  [TaskFrequency.Repeat]: Repeat2Icon,
};
