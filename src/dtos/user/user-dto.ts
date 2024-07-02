import { z } from "zod";

const documentTypeEnum = z.enum(["RG", "CNH", "Passport"]);

const createUserDTOSchema = z.object({
    email: z.string().email(),
    profilePicture: z.string().optional(),
    password: z.string().min(6),
    phoneNumber: z.string().min(12),
    fullName: z.string().min(8),
    documentFront: z.string().optional(),
    documentBack: z.string().optional(),
    documentType: documentTypeEnum.optional(),
    verified: z.boolean().optional().default(false),
});

type CreateUserDTO = z.infer<typeof createUserDTOSchema>

export{
    createUserDTOSchema,
    type CreateUserDTO
}