import { z } from 'zod'
import { PrismaClient, ServiceDayPeriod } from '@prisma/client'

const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/

const createServiceDaysDTOSchema = z.object({
    date: z.string().regex(dateRegex, "Date must be in DD/MM/YYYY format").transform((val) => {
        const [day, month, year] = val.split('/')
        return new Date(`${year}-${month}-${day}`)
    }),
    period: z.nativeEnum(ServiceDayPeriod).default("FULL_DAY"),
    serviceId: z.string().regex(uuidRegex, "Id must be in a UUID format."),
})

const updateServiceDaysDTOSchema = z.object({
    id: z.string().regex(uuidRegex, "Id must be in a UUID format.").optional(),
    date: z.string().regex(dateRegex, "Date must be in DD/MM/YYYY format").transform((val) => {
        const [day, month, year] = val.split('/')
        return new Date(`${year}-${month}-${day}`)
    }).optional(),
    period: z.nativeEnum(ServiceDayPeriod).optional(),
    serviceId: z.string().regex(uuidRegex, "Id must be in a UUID format.")
})

const getServiceDayDTOSchema = z.object({
    id: z.string().regex(uuidRegex, "Id must be in a UUID format.")
})

type CreateServiceDaysDTO = z.infer<typeof createServiceDaysDTOSchema>
type UpdateServiceDaysDTO = z.infer<typeof updateServiceDaysDTOSchema>
type GetServiceDayDTO = z.infer<typeof getServiceDayDTOSchema>

export {
    createServiceDaysDTOSchema,
    updateServiceDaysDTOSchema,
    getServiceDayDTOSchema,
    type CreateServiceDaysDTO,
    type UpdateServiceDaysDTO,
    type GetServiceDayDTO
}

