import { nativeEnum, z } from 'zod'
import { ReservationRejectionReason, ReservationStatus } from '@prisma/client'

const createReservationDTOSchema = z.object({
  id: z.string().uuid(),
  rejectionReason: z.nativeEnum(ReservationRejectionReason).optional(),
  startingTime: z.date(),
  endTime: z.date(),
  adressNumber: z.number(),
  adressStreet: z.string(),
  adressNeighborhood: z.string(),
  adressCity: z.string(),
  adressState: z.string(),
  adressCEP: z.number(),
  comment: z.string().optional(),
  solicitationDate: z.date(),
  commentReviewForProvider: z.string(),
  ratingReviewForProvider: z.number().max(10).min(0),
  commentReviewForClient: z.string(),
  ratingReviewForClient: z.number().max(10).min(0),
  status: z.nativeEnum(ReservationStatus),
})

type ReservationDTO = z.infer<typeof createReservationDTOSchema>

export { createReservationDTOSchema, type ReservationDTO }
