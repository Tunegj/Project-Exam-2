import type { InputHTMLAttributes } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  helperText?: string;
};

/**
 * Labelled text input with an optional helper text or error message.
 * The message is linked to the input so screen readers can announce it.
 * @param props.label - Label text for the input.
 * @param props.error - Error message; replaces the helper text and marks the field invalid.
 * @param props.helperText -  hint shown under the input when there is no error.
 */
export default function FormField({
  label,
  name,
  error,
  helperText,
  id,
  className = "",
  ...props
}: FormFieldProps) {
  const inputId = id ?? name;
  const messageId = `${inputId}-message`;
  const message = error || helperText;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input
        type="text"
        name={name}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={`text-navy focus:ring-coastal h-12 rounded-lg border bg-white px-4 outline-none focus:ring-2 ${
          error ? "border-error" : "border-muted"
        } ${className}`}
        {...props}
      />
      {message && (
        <p id={messageId} className={`text-sm ${error ? "text-error" : "text-muted"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
