import { z } from 'zod'
import { ReservationRejectionReason, ReservationStatus } from '@prisma/client'

const createReservationDTOSchema = z.object({
  //id: z.string().uuid(),
  //rejectionReason: z.nativeEnum(ReservationRejectionReason).optional(),
  startingTime: z.date(),
  endTime: z.date(),
  addressNumber: z.number(),
  addressStreet: z.string(),
  addressNeighborhood: z.string(),
  addressCity: z.string(),
  addressState: z.string(),
  addressCEP: z.number(),
  comment: z.string().optional(),
  solicitationDate: z.date(),
  commentReviewForProvider: z.string().optional(),
  ratingReviewForProvider: z.number().max(10).min(0),
  commentReviewForClient: z.string(),
  ratingReviewForClient: z.number().max(10).min(0),
  //status: z.nativeEnum(ReservationStatus).default("REQUESTED"),
  // Relacionamentos
  userEmail: z.string().email(),
  serviceId: z.string().uuid()
})

type CreateReservationDTO = z.infer<typeof createReservationDTOSchema>

export { createReservationDTOSchema, type CreateReservationDTO }
