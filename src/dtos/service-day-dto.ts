import { z } from 'zod'
import { PrismaClient, ServiceDayPeriod } from '@prisma/client'

const createServiceDayDTOSchema = z.object({
    date: z.date(),
    period: z.nativeEnum(ServiceDayPeriod)
})

type CreateServiceDayDTO = z.infer<typeof createServiceDayDTOSchema>

export {
    createServiceDayDTOSchema,
    type CreateServiceDayDTO
}

