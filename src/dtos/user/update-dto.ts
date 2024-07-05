import { z } from 'zod'

const documentTypeEnum = z.enum(['RG', 'CNH', 'Passport'])

const createUpdateDTOSchema = z.object({
  email: z.string().email(),
  profilePicture: z
    .string()
    .nullable()
    .optional()
    .default(null)
    .transform((value) => value ?? null),
  password: z.string().min(6).optional(),
  phoneNumber: z
    .string()
    .min(12)
    .nullable()
    .optional()
    .default(null)
    .transform((value) => value ?? null),
  fullName: z.string().min(8).optional(),
  documentFront: z
    .string()
    .nullable()
    .optional()
    .default(null)
    .transform((value) => value ?? null),
  documentBack: z
    .string()
    .nullable()
    .optional()
    .default(null)
    .transform((value) => value ?? null),
  documentType: documentTypeEnum
    .nullable()
    .optional()
    .default(null)
    .transform((value) => value ?? null),
  verified: z.boolean().default(false).optional(),
})

type UpdateUserDTO = z.infer<typeof createUpdateDTOSchema>

export { createUpdateDTOSchema, type UpdateUserDTO }
