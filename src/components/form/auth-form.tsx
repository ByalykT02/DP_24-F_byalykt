"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormProps } from "~/lib/types/auth-form";
import Image from "next/image";
import selection from "~/lib/data/selection.json";
import { useForm } from "react-hook-form";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import FormStatus from "./form-status";

export const AuthForm = ({
  title,
  description,
  schema,
  disabled,
  fields,
  submitLabel,
  success,
  error,
  onSubmit,
  alternativeAction,
}: AuthFormProps) => {
  const work = selection.picks[0]!;
  const form = useForm<Record<string, string>>({
    resolver: zodResolver(schema),
    defaultValues: fields.reduce(
      (acc, field) => ({
        ...acc,
        [field.name]: "",
      }),
      {},
    ),
  });
  return (
    <div className="gallery grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
      <div className="hidden md:block">
        <Image
          src={work.image}
          alt={work.title}
          className="max-h-[70vh] w-full object-cover"
          width={work.width}
          height={work.height}
          priority
        />
        <p className="mt-3 text-sm">
          {work.title}, {work.artistName}, {work.yearAsString}
        </p>
      </div>
      <div className="mx-auto w-full max-w-sm">
        <h1 className="section-title">{title}</h1>
        <p className="mb-7 mt-2 text-muted-foreground">{description}</p>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              {fields.map((field) => (
                <FormField
                  key={field.name}
                  control={form.control}
                  name={field.name}
                  render={({ field: fieldProps }) => (
                    <FormItem>
                      <FormLabel>{field.label}</FormLabel>
                      <FormControl>
                        <Input
                          disabled={disabled}
                          {...fieldProps}
                          type={field.type}
                          placeholder={field.placeholder}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
            <FormStatus error={error} success={success} />

            <Button type="submit" className="h-11 w-full" disabled={disabled}>
              {submitLabel}
            </Button>
          </form>
        </Form>

        <div className="relative mt-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        {alternativeAction}
      </div>
    </div>
  );
};
