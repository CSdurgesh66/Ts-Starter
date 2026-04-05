import { z } from "zod"

export const pingSchema = z.object({
    message: z.string().min(2, "message must be atleast 2 character long")
})