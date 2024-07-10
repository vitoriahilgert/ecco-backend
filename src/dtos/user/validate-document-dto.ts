import { z } from 'zod'

const validateDocumentDTOSchema = z.object({
    email: z.string().email(),
    documentFront: z.string(),
    documentBack: z.string(),
    documentType: z.string()
})

type ValidateDocumentDTO = z.infer<typeof validateDocumentDTOSchema>

export {
    validateDocumentDTOSchema,
    ValidateDocumentDTO
}