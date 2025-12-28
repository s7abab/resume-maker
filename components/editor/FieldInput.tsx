"use client";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

interface FieldInputProps {
  label: string;
  type?: "text" | "textarea" | "email" | "tel" | "url";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  rows?: number;
}

export default function FieldInput({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  rows = 3,
}: FieldInputProps) {
  if (type === "textarea") {
    return (
      <Textarea
        label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        error={error}
        rows={rows}
      />
    );
  }

  return (
    <Input
      label={label}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      error={error}
    />
  );
}

