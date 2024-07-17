import { z } from 'zod'

const documentTypeEnum = z.enum(['RG', 'CNH', 'Passport'])

const createUserDTOSchema = z.object({
  email: z.string().email(),
  profilePicture: z.string().optional().nullable(),
  password: z.string().min(6),
  phoneNumber: z.string().min(11),
  fullName: z.string().min(6),
  documentFront: z.string().optional().nullable(),
  documentBack: z.string().optional().nullable(),
  documentType: documentTypeEnum.optional().nullable(),
  verified: z.boolean().optional().default(false),
})

type CreateUserDTO = z.infer<typeof createUserDTOSchema>

export { createUserDTOSchema, type CreateUserDTO }
