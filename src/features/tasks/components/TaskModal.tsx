import { Button } from "@/common/ui/actions/button";
import { ValueSlider } from "@/common/ui/fields/ValueSlider";
import { Input } from "@/common/ui/fields/input";
import { Textarea } from "@/common/ui/fields/textarea";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/common/ui/surfaces/form";
import { useAppSettings } from "@/features/settings/hooks/useAppSettings";
import { KidAssignmentPicker } from "@/features/tasks/components/KidAssignmentPicker";
import { TaskOptionPicker } from "@/features/tasks/components/TaskOptionPicker";
import {
  taskCategoryIcons,
  taskFrequencyIcons,
} from "@/features/tasks/components/task-icons";
import { taskListSchema } from "@/features/tasks/datatable/TaskListSchema";
import { useTaskAssignments } from "@/features/tasks/hooks/useTaskAssignments";
import { useTaskMutations } from "@/features/tasks/hooks/useTaskMutations";
import { Task, TaskCategory, TaskFrequency } from "@/features/tasks/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type TaskFormValues = z.infer<typeof taskListSchema>;

const pointPresets = [10, 25, 50, 100, 250, 500];

interface TaskModalProps {
  modalOpen: boolean;
  onModalOpenChange: (open: boolean) => void;
  existingTask?: Task;
  onTaskUpdated?: () => void;
}
export const TaskModal = ({
  modalOpen,
  onModalOpenChange,
  existingTask,
  onTaskUpdated,
}: TaskModalProps) => {
  const { addTaskMutation, updateTaskMutation, assignTaskMutation } =
    useTaskMutations();
  const { taskAssignments } = useTaskAssignments(existingTask?.id ?? "");
  const { settings } = useAppSettings();
  const pointsPerDollar = settings?.pointsPerDollar;

  const isEditing = !!existingTask;

  const defaultValues = useMemo(
    () => ({
      title: existingTask?.title || "",
      description: existingTask?.description || "",
      pointValue: existingTask?.pointValue || 50,
      category: existingTask?.category || TaskCategory.Household,
      frequency: existingTask?.frequency || TaskFrequency.Daily,
      note: existingTask?.note || "",
      assignedUserIds: taskAssignments.map((user) => user.id),
    }),
    [existingTask, taskAssignments],
  );

  const handleSubmit = async (
    { assignedUserIds, ...task }: TaskFormValues,
    addAnother = false,
  ) => {
    const initialUserIds = defaultValues.assignedUserIds;
    const assignmentsChanged =
      assignedUserIds.length !== initialUserIds.length ||
      assignedUserIds.some((id) => !initialUserIds.includes(id));

    try {
      const savedTask = isEditing
        ? await updateTaskMutation.mutateAsync({
            taskId: existingTask.id,
            task,
          })
        : await addTaskMutation.mutateAsync(task);

      if (assignmentsChanged) {
        await assignTaskMutation.mutateAsync({
          taskId: savedTask.id,
          userIds: assignedUserIds,
        });
      }

      toast.success(
        isEditing
          ? `Updated "${savedTask.title}"`
          : `Created "${savedTask.title}"`,
      );
      onTaskUpdated?.();

      if (addAnother) {
        form.reset({
          ...defaultValues,
          category: task.category,
          frequency: task.frequency,
          pointValue: task.pointValue,
          assignedUserIds,
        });
        form.setFocus("title");
      } else {
        onModalOpenChange(false);
      }
    } catch (error) {
      console.error(`Error saving task:`, error);
    }
  };
  const handleCancel = () => {
    onModalOpenChange(false);
  };

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskListSchema),
    defaultValues,
  });

  useEffect(() => {
    if (modalOpen) {
      form.reset(defaultValues);
    }
  }, [modalOpen, form, defaultValues]);

  const isSaving =
    addTaskMutation.isPending ||
    updateTaskMutation.isPending ||
    assignTaskMutation.isPending;

  const modalTitle = isEditing ? "Edit task" : "Add task";
  const modalDescription = isEditing
    ? `Edit task "${existingTask?.sequenceNumber}"`
    : "Add a new task and set initial values";

  return (
    <>
      <ActionModal
        open={modalOpen}
        onOpenChange={onModalOpenChange}
        onCancel={handleCancel}
        onConfirm={form.handleSubmit((data) => handleSubmit(data))}
        title={modalTitle}
        description={modalDescription}
        className="sm:max-w-2xl"
        secondaryAction={
          !isEditing && (
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              onClick={form.handleSubmit((data) => handleSubmit(data, true))}
            >
              Save & add another
            </Button>
          )
        }
      >
        <Form {...form}>
          <form
            className="space-y-8"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter task title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter task description (optional)"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <TaskOptionPicker
                      value={field.value}
                      onChange={field.onChange}
                      enumType={TaskCategory}
                      icons={taskCategoryIcons}
                      className="grid-cols-3 sm:grid-cols-6"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="frequency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Frequency</FormLabel>
                  <FormControl>
                    <TaskOptionPicker
                      value={field.value}
                      onChange={field.onChange}
                      enumType={TaskFrequency}
                      icons={taskFrequencyIcons}
                      className="grid-cols-5"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pointValue"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-baseline gap-2">
                    <FormLabel>Point Value</FormLabel>
                    {pointsPerDollar && (
                      <span className="text-sm text-muted-foreground">
                        ≈ ${(field.value / pointsPerDollar).toFixed(2)}
                      </span>
                    )}
                  </div>
                  <FormControl>
                    <div className="flex flex-col gap-4 pt-4">
                      <ValueSlider
                        value={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                        max={500}
                        step={5}
                      />
                      <div className="flex flex-wrap gap-2 pt-2 justify-center">
                        {pointPresets.map((preset) => (
                          <Button
                            key={preset}
                            type="button"
                            size="sm"
                            variant={
                              field.value === preset ? "primary" : "outline"
                            }
                            onClick={() => field.onChange(preset)}
                          >
                            {preset}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="assignedUserIds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assign To</FormLabel>
                  <FormControl>
                    <KidAssignmentPicker
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter a note about this task."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </ActionModal>
    </>
  );
};
