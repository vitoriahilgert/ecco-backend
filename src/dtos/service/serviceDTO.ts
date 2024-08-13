import { z } from 'zod'

const MIN_PRICE = 0.01

const createServiceDTOSchema = z.object({
    maxPrice: z.number().min(MIN_PRICE).nullable().optional(),
    minPrice: z.number().min(MIN_PRICE).nullable().optional(),
    fixedPrice: z.number().min(MIN_PRICE).optional(),
    subCategoryId: z.string().uuid(),
    userEmail: z.string().email(),
})

const updateServiceDTOSchema = z.object({
    //id: z.string().uuid(),
    maxPrice: z.number().min(MIN_PRICE).optional(),
    minPrice: z.number().min(MIN_PRICE).optional(),
    fixedPrice: z.number().min(MIN_PRICE).optional(),
    subCategoryId: z.string().uuid().optional(),
})

const getServiceDTOSchema = z.object({
    id: z.string().uuid(),
})

const searchServiceDTOSchema = z.object({
    categoryId: z.string().uuid(),
    startingDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "Expected date string",
    }).transform((val) => new Date(val)),
    endDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "Expected date string",
    }).transform((val) => new Date(val)),
    subCategoryId: z.string().uuid().optional()
})

type CreateServiceDTO = z.infer<typeof createServiceDTOSchema>
type UpdateServiceDTO = z.infer<typeof updateServiceDTOSchema>
type GetServiceDTO = z.infer<typeof getServiceDTOSchema>
type SearchServiceDTO = z.infer<typeof searchServiceDTOSchema>

export {
    createServiceDTOSchema,
    updateServiceDTOSchema,
    getServiceDTOSchema,
    searchServiceDTOSchema,
    type CreateServiceDTO,
    type UpdateServiceDTO,
    type GetServiceDTO,
    type SearchServiceDTO,
    MIN_PRICE
}
