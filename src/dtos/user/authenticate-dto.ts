import { z } from "zod";

const createAuthenticateDTOSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

type CreateUserDTO = z.infer<typeof createAuthenticateDTOSchema>

export{
    createAuthenticateDTOSchema,
    type CreateUserDTO
}