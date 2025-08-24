import { contactFormSchema } from "@/constance/contact-form-schema";
import z from "zod";

export type ContactFormSchema = z.infer<typeof contactFormSchema>;