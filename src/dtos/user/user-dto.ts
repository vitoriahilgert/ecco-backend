import { z } from 'zod'

const documentTypeEnum = z.enum(['RG', 'CNH', 'Passport'])

const createUserDTOSchema = z.object({
  email: z.string().email(),
  profilePicture: z
    .string()
    .optional()
    .nullable()
    .transform((value) => {
      if (value === undefined) {
        return null
      }

      return value
    }),
  password: z.string().min(6),
  phoneNumber: z.string().min(12),
  fullName: z.string().min(8),
  documentFront: z
    .string()
    .nullable()
    .optional()
    .transform((value) => {
      if (value === undefined) {
        return null
      }
      return value
    }),
  documentBack: z
    .string()
    .optional()
    .nullable()
    .transform((value) => {
      if (value === undefined) {
        return null
      }
      return value
    }),
  documentType: documentTypeEnum
    .optional()
    .nullable()
    .transform((value) => {
      if (value === undefined) {
        return null
      }
      return value
    }),
  verified: z.boolean().optional().default(false),
})

type CreateUserDTO = z.infer<typeof createUserDTOSchema>

export { createUserDTOSchema, type CreateUserDTO }
