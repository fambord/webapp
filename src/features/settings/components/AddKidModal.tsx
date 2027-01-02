import { Input } from "@/common/ui/fields/input";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/common/ui/surfaces/form";
import { cn } from "@/common/utils/classNames";
import { submitForm } from "@/common/utils/submitForm";
import { useAddKid } from "@/features/parents/hooks/useAddKid";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const addKidSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  birthDate: z.union([z.iso.date("Enter a valid date"), z.literal("")]),
  username: z.string().trim().min(1, "Username is required"),
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type AddKidFormValues = z.infer<typeof addKidSchema>;

const defaultValues: AddKidFormValues = {
  firstName: "",
  birthDate: "",
  username: "",
  email: "",
  password: "",
};

interface AddKidModalProps {
  modalOpen: boolean;
  onModalOpenChange: (open: boolean) => void;
}

export const AddKidModal = ({
  modalOpen,
  onModalOpenChange,
}: AddKidModalProps) => {
  const addKidMutation = useAddKid();

  const form = useForm<AddKidFormValues>({
    resolver: zodResolver(addKidSchema),
    defaultValues,
  });

  useEffect(() => {
    if (modalOpen) {
      form.reset(defaultValues);
    }
  }, [modalOpen, form]);

  const handleSubmit = async ({ birthDate, ...data }: AddKidFormValues) => {
    await addKidMutation.mutateAsync({
      ...data,
      birthDate: birthDate || undefined,
    });
    toast.success(`${data.firstName} has been added`);
  };

  return (
    <ActionModal
      open={modalOpen}
      onOpenChange={onModalOpenChange}
      onConfirm={() => submitForm(form, handleSubmit)}
      title="Add kid"
      description="Create a new kid account"
    >
      <Form {...form}>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter first name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="birthDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Birthdate</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      className={cn(
                        "dark:scheme-dark",
                        !field.value && "text-muted-foreground",
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Enter username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Enter email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter password"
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
  );
};
