import { Button } from "@/common/ui/actions/button";
import { Input } from "@/common/ui/fields/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/common/ui/surfaces/form";
import { InfoCard } from "@/common/ui/surfaces/InfoCard";
import {
  useAppSettings,
  useUpdateAppSettings,
} from "@/features/settings/hooks/useAppSettings";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppWindowIcon } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const appSettingsSchema = z.object({
  pointsPerDollar: z
    .number("Enter a number")
    .int("Must be a whole number")
    .min(1, "Must be at least 1")
    .max(100000, "Must be at most 100,000"),
});

type AppSettingsFormValues = z.infer<typeof appSettingsSchema>;

export const AppSettingsCard = () => {
  const { settings, isLoading } = useAppSettings();
  const { mutate: updateSettings, isPending } = useUpdateAppSettings();

  const form = useForm<AppSettingsFormValues>({
    resolver: zodResolver(appSettingsSchema),
    defaultValues: { pointsPerDollar: 100 },
  });

  useEffect(() => {
    if (settings) {
      form.reset({ pointsPerDollar: settings.pointsPerDollar });
    }
  }, [settings, form]);

  const handleSubmit = (values: AppSettingsFormValues) => {
    updateSettings(values, {
      onSuccess: () => toast.success("Settings saved"),
    });
  };

  return (
    <InfoCard
      title="Application"
      description="Manage how the app works for your family."
      icon={<AppWindowIcon />}
      loading={isLoading}
    >
      <Form {...form}>
        <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>
          <FormField
            control={form.control}
            name="pointsPerDollar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Points per dollar</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={1}
                    step={1}
                    className="w-32"
                    {...field}
                    onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    value={Number.isNaN(field.value) ? "" : field.value}
                  />
                </FormControl>
                <FormDescription>
                  {Number.isFinite(field.value) && field.value > 0
                    ? `${field.value} points = $1.00`
                    : "How many points convert to one dollar"}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            variant="primary"
            type="submit"
            disabled={!form.formState.isDirty || isPending}
          >
            Save
          </Button>
        </form>
      </Form>
    </InfoCard>
  );
};
