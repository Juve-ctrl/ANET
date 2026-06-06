"use client";

import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

import { cn } from "@/utils";

type FieldState = "default" | "error" | "success" | "loading";

type FieldWrapperProps = {
  id?: string;
  label?: string;
  helpText?: string;
  error?: string;
  success?: string;
  required?: boolean;
  state?: FieldState;
  children: ReactNode;
};

function FieldWrapper({ id, label, helpText, error, success, required, state = "default", children }: FieldWrapperProps) {
  return (
    <label className="block" htmlFor={id}>
      {label ? (
        <span className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100">
          {label}
          {required ? <span className="ml-1 text-status-critical">*</span> : null}
        </span>
      ) : null}
      <div className="relative">
        {children}
        {state === "loading" ? (
          <span className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
        ) : null}
      </div>
      {error ? <p className="mt-2 text-sm font-medium text-status-critical">{error}</p> : null}
      {success ? <p className="mt-2 text-sm font-medium text-status-success">{success}</p> : null}
      {helpText && !error && !success ? <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{helpText}</p> : null}
    </label>
  );
}

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & Omit<FieldWrapperProps, "children"> & {
  leftAddon?: ReactNode;
  rightAddon?: ReactNode;
};

export function TextInput({
  id,
  label,
  helpText,
  error,
  success,
  required,
  state,
  className,
  leftAddon,
  rightAddon,
  type = "text",
  ...props
}: TextInputProps) {
  const fieldState = error ? "error" : success ? "success" : state;

  return (
    <FieldWrapper error={error} helpText={helpText} id={id} label={label} required={required} state={fieldState} success={success}>
      <div className="flex rounded-control shadow-sm">
        {leftAddon ? <span className="inline-flex items-center rounded-l-control border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">{leftAddon}</span> : null}
        <input
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={Boolean(error)}
          className={cn(
            "min-h-11 w-full rounded-control border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:shadow-focus dark:border-slate-700 dark:bg-slate-950 dark:text-white",
            Boolean(leftAddon) && "rounded-l-none",
            Boolean(rightAddon) && "rounded-r-none",
            error && "border-status-critical focus:border-status-critical",
            success && "border-status-success focus:border-status-success",
            className,
          )}
          id={id}
          required={required}
          type={type}
          {...props}
        />
        {rightAddon ? <span className="inline-flex items-center rounded-r-control border border-l-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">{rightAddon}</span> : null}
      </div>
    </FieldWrapper>
  );
}

export function EmailInput(props: Omit<TextInputProps, "type">) {
  return <TextInput autoComplete="email" type="email" {...props} />;
}

export function PasswordInput(props: Omit<TextInputProps, "type">) {
  return <TextInput autoComplete="current-password" type="password" {...props} />;
}

export function PhoneInput(props: Omit<TextInputProps, "type">) {
  return <TextInput autoComplete="tel" type="tel" {...props} />;
}

export function SearchInput(props: Omit<TextInputProps, "type">) {
  return <TextInput type="search" {...props} />;
}

export function NumberInput(props: Omit<TextInputProps, "type">) {
  return <TextInput inputMode="numeric" type="number" {...props} />;
}

export function DateInput(props: Omit<TextInputProps, "type">) {
  return <TextInput type="date" {...props} />;
}

export function TimeInput(props: Omit<TextInputProps, "type">) {
  return <TextInput type="time" {...props} />;
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & Omit<FieldWrapperProps, "children">;

export function Textarea({ id, label, helpText, error, success, required, state, className, ...props }: TextareaProps) {
  return (
    <FieldWrapper error={error} helpText={helpText} id={id} label={label} required={required} state={error ? "error" : success ? "success" : state} success={success}>
      <textarea
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-28 w-full rounded-control border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:shadow-focus dark:border-slate-700 dark:bg-slate-950 dark:text-white",
          error && "border-status-critical focus:border-status-critical",
          success && "border-status-success focus:border-status-success",
          className,
        )}
        id={id}
        required={required}
        {...props}
      />
    </FieldWrapper>
  );
}

type InputGroupProps = {
  children: ReactNode;
  className?: string;
};

export function InputGroup({ children, className }: InputGroupProps) {
  return <div className={cn("grid gap-4 md:grid-cols-2", className)}>{children}</div>;
}
