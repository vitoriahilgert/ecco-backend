import { z } from 'zod'

const rejectReason = z.enum([
  'DISTANCE_TOO_LARGE',
  'NEGATIVE_HISTORY',
  'UNAVAILABLE_TIME',
])

const statusEnum = z.enum([
  'REQUESTED',
  'CANCELLED',
  'REJECTED',
  'ACCEPTED',
  'COMPLETED',
])

const createReservationDTOSchema = z.object({
  id: z.string().uuid(),
  rejectionReason: rejectReason.optional().nullable(),
  startingTime: z.date(),
  endTime: z.date(),
  adressNumber: z.number(),
  adressNeighborhood: z.string(),
  adressCity: z.string(),
  adressState: z.string(),
  adressCEP: z.number(),
  comment: z.string().optional().nullable(),
  solicitationDate: z.date(),
  commentReviewfoProvider: z.string(),
  commentReviewForClient: z.string(),
  ratingReviewForClient: z.number(),
  status: statusEnum,
})

type ReservationDTO = z.infer<typeof createReservationDTOSchema>

export { createReservationDTOSchema, type ReservationDTO }
