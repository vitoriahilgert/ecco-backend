import { z } from 'zod'

const documentTypeEnum = z.enum(['RG', 'CNH', 'Passport'])

const UpdateDTOSchema = z.object({
  profilePicture: z.string().nullable().optional(),
  password: z.string().min(6).optional().nullable(),
  phoneNumber: z.string().min(12).nullable().optional(),
  fullName: z.string().min(8).optional(),
  documentFront: z.string().nullable().optional(),
  documentBack: z.string().nullable().optional(),
  documentType: documentTypeEnum.nullable().optional(),
  verified: z.boolean().default(false).optional(),
})

type UpdateUserDTO = z.infer<typeof UpdateDTOSchema>

export { UpdateDTOSchema, type UpdateUserDTO }
