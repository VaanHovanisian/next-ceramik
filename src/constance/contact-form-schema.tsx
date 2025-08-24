import { z } from "zod"

export const contactFormSchema = z.object({
    name: z.string().min(2),
    email: z.email(),
    phone: z.string().min(9),
    message: z.string().optional(),
    company: z.string().optional(),
}) 