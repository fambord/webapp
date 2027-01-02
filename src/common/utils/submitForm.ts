import { FieldValues, UseFormReturn } from "react-hook-form";

export const submitForm = async <
  TFieldValues extends FieldValues,
  TTransformedValues = TFieldValues,
>(
  form: UseFormReturn<TFieldValues, unknown, TTransformedValues>,
  onValid: (data: TTransformedValues) => unknown,
): Promise<boolean> => {
  let isValid = false;
  await form.handleSubmit(async (data) => {
    isValid = true;
    await onValid(data);
  })();
  return isValid;
};
