"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  options: { value: string; label: string }[];
  className?: string;
  disabled?: boolean;
}

function Select({ value, onValueChange, placeholder, options, className, disabled }: SelectProps) {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value || ""}
        onChange={(e) => onValueChange?.(e.target.value)}
        disabled={disabled}
        className={cn(
          "flex h-10 w-full appearance-none rounded-lg border border-[hsl(var(--input))] bg-[hsl(var(--secondary))] px-3 py-2 pr-8 text-sm text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:border-[hsl(var(--primary))] disabled:cursor-not-allowed disabled:opacity-50 transition-colors cursor-pointer",
          !value && "text-[hsl(var(--muted-foreground))]"
        )}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-[hsl(var(--popover))] text-[hsl(var(--foreground))]">
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))] pointer-events-none" />
    </div>
  );
}

export { Select };
