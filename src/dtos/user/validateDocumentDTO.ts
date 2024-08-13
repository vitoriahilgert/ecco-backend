import { z } from 'zod'
import { UserDocumentType } from '@prisma/client'

const validateDocumentDTOSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  phoneNumber: z.string().min(12).optional(),
  fullName: z.string().min(8).optional(),
  profilePicture: z.string().optional(),
  documentFront: z.string(),
  documentBack: z.string(),
  documentType: z.nativeEnum(UserDocumentType),
  verified: z.boolean().default(false).optional(),
})

type ValidateDocumentDTO = z.infer<typeof validateDocumentDTOSchema>

export { validateDocumentDTOSchema, ValidateDocumentDTO }
