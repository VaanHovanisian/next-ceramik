"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { Checkbox } from "../ui";

interface Props {
  className?: string;
  text: string | React.ReactNode;
  value: string;
  onCheckedChange: (cheacked: boolean) => void;
  cheacked?: boolean;
  style?: boolean;
}

export const FilterCheckbox: React.FC<Props> = (props) => {
  const { className, text, value, onCheckedChange, cheacked, style } = props;
  return (
    <label className={cn("flex items-center gap-2 relative", className)}>
      <Checkbox
        className={cn("w-5 h-5", {
          "absolute opacity-0": style,
        })}
        value={value}
        checked={cheacked}
        onCheckedChange={onCheckedChange}
      />
      {text}
      {style && (
        <span
          className={cn("absolute inset-0 w-5 h-5", {
            "border-2 border-black": cheacked,
          })}
        ></span>
      )}
    </label>
  );
};
