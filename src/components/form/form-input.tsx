"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Input, Textarea } from "../ui";
import { X } from "lucide-react";
import { useFormContext } from "react-hook-form";

interface Props {
  className?: string;
  required?: boolean;
  label?: string;
  name: string;
  type?: string;
  isTextarea?: boolean;
}

export const FormInput: React.FC<Props> = (props) => {
  const { className, name, label, required, isTextarea, type } = props;

  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const value = watch(name);

  return (
    <label className={cn("flex flex-col gap-4", className)}>
      {label && (
        <span>
          {label} {required && <i className="text-red-500">*</i>}
        </span>
      )}
      <span className="relative">
        {isTextarea ? (
          <Textarea
            className="border-1 border-black"
            {...register(name)}
            name={name}
          />
        ) : (
          <Input
            className="border-1 border-black"
            {...register(name)}
            name={name}
            type={type}
          />
        )}
        {value && (
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100"
            onClick={() => {
              setValue(name, "");
            }}
          >
            <X />
          </button>
        )}
      </span>

      {errors && (
        <span className="text-red-500">{errors[name]?.message as string}</span>
      )}
    </label>
  );
};
