import * as z from "zod";

export interface FormField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
}

export interface AuthFormProps {
  title: string;
  description: string;
  schema: z.ZodType<Record<string, string>, Record<string, string>>;
  fields: FormField[];
  submitLabel: string;
  disabled: boolean;
  onSubmit: (values: any) => void;
  alternativeAction: React.ReactNode;
  success: string | undefined;
  error: string | undefined;
}

export type AuthResponse = {
  error?: string;
  success?: string;
}