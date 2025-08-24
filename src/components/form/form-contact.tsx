"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { FormInput } from "./form-input";
import { Button } from "../ui";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";
import { contactFormSchema } from "@/constance/contact-form-schema";
import { ContactFormSchema } from "@/@types/form";
import { Hero } from "../hero";
interface Props {
  className?: string;
}

export const FormContact: React.FC<Props> = (props) => {
  const { className } = props;

  const form = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      email: "",
      phone: "",
      name: "",
      message: "",
      company: "",
    },
  });

  const onSubmit = async (data: ContactFormSchema) => {
    try {
      const res = await signIn("credentials", { ...data, redirect: false });
      if (!res?.ok) {
        throw new Error("failed login");
      }
      toast.success("success login");
    } catch (error) {
      console.log(error);
      toast.error("failed login");
    }
  };

  return (
    <>
    
      <FormProvider {...form}>

          <Hero bgUrl="/hero.svg">content</Hero>

        <form 
          onSubmit={form.handleSubmit(onSubmit)}
          className={cn("grid grid-cols-2  max-w-[600px] mx-auto  gap-4 mt-10 mb-10", className)}
        >
          <FormInput  name="email" label="Email" />
          <FormInput name="phone" label="Phone" />
          <FormInput name="company" label="Company" />
          <FormInput name="name" label="Name" />
          <FormInput isTextarea className="col-span-2" name="message" label="Message" />

          <Button className="col-span-2">Войти</Button>
        </form>
      </FormProvider>
    </>
  );
};
