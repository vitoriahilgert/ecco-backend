import { z } from 'zod'

const MIN_PRICE = 0.01
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const createServiceDTOSchema = z.object({
    maxPrice: z.number().min(MIN_PRICE).optional(),
    minPrice: z.number().min(MIN_PRICE).optional(),
    fixedPrice: z.number().min(MIN_PRICE).optional(),
    subCategoryId: z.string().regex(uuidRegex, "Id must be in a UUID format."),
    userEmail: z.string().email()
})

const updateServiceDTOSchema = z.object({
    id: z.string().regex(uuidRegex, "Id must be in a UUID format"),
    maxPrice: z.number().min(MIN_PRICE).optional().nullable(),
    minPrice: z.number().min(MIN_PRICE).optional().nullable(),
    fixedPrice: z.number().min(MIN_PRICE).optional().nullable(),
    subCategoryId: z.string().regex(uuidRegex, "Id must be in a UUID format.").optional(),
})

const getServiceDTOSchema = z.object({
    id: z.string().regex(uuidRegex, "Id must be in a UUID format.")
})

type CreateServiceDTO = z.infer<typeof createServiceDTOSchema>
type UpdateServiceDTO = z.infer<typeof updateServiceDTOSchema>
type GetServiceDTO = z.infer<typeof getServiceDTOSchema>

export {
    createServiceDTOSchema,
    updateServiceDTOSchema,
    getServiceDTOSchema,
    type CreateServiceDTO,
    type UpdateServiceDTO,
    type GetServiceDTO,
}