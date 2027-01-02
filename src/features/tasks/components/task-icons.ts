import { TaskCategory, TaskFrequency } from "@/features/tasks/types";
import {
  ActivityIcon,
  Calendar1Icon,
  CalendarDaysIcon,
  CalendarRangeIcon,
  CalendarSyncIcon,
  GraduationCapIcon,
  HandMetalIcon,
  HomeIcon,
  type LucideIcon,
  Repeat2Icon,
  ShieldQuestionIcon,
  UserStarIcon,
} from "lucide-react";

export const taskCategoryIcons: Record<TaskCategory, LucideIcon> = {
  [TaskCategory.Personal]: UserStarIcon,
  [TaskCategory.Academic]: GraduationCapIcon,
  [TaskCategory.Household]: HomeIcon,
  [TaskCategory.Helpful]: HandMetalIcon,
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
