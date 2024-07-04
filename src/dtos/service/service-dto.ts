import { z } from 'zod'

const MIN_PRICE = 0.01
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const createServiceDTOSchema = z.object({
    maxPrice: z.number().min(MIN_PRICE).optional(),
    minPrice: z.number().min(MIN_PRICE).optional(),
    fixedPrice: z.number().min(MIN_PRICE).optional(),
    subCategoryId: z.string().regex(uuidRegex, "Id must be in a UUID format"),
    userEmail: z.string().email()
})

const getServiceDTOSchema = z.object({
    id: z.string().regex(uuidRegex, "Id must be in a UUID format")
})


type GetServiceDTO = z.infer<typeof getServiceDTOSchema>
type CreateServiceDTO = z.infer<typeof createServiceDTOSchema>

export {
    createServiceDTOSchema,
    getServiceDTOSchema,
    type GetServiceDTO,
    type CreateServiceDTO
}