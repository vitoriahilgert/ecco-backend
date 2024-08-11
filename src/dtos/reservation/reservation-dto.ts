import { z } from 'zod'
import { ReservationRejectionReason, ReservationStatus } from '@prisma/client'

const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/

enum UserRole { CLIENT = "CLIENT", PROVIDER = "PROVIDER" }

const createReservationDTOSchema = z.object({
  startingTime: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Expected date string",
  }).transform((val) => new Date(val)),
  endTime: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Expected date string",
  }).transform((val) => new Date(val)),
  addressNumber: z.number(),
  addressStreet: z.string(),
  addressNeighborhood: z.string(),
  addressCity: z.string(),
  addressState: z.string(),
  addressCEP: z.string(),
  comment: z.string().optional(),
  userEmail: z.string().email(),
  serviceId: z.string().uuid()
})

const UpdateReservationStatusDTOSchema = z.object({
  status: z.nativeEnum(ReservationStatus),
  rejectionReason: z.nativeEnum(ReservationRejectionReason).optional()
})

const GetReservationDTOSchema = z.object({
  id: z.string().uuid()
})

const CreateReviewDTOSchema = z.object({
  id: z.string().uuid(),
  comment: z.string(),
  rating: z.number().max(5).min(0)
})

type CreateReservationDTO = z.infer<typeof createReservationDTOSchema>
type GetReservationDTO = z.infer<typeof GetReservationDTOSchema>
type UpdateReservationStatusDTO = z.infer<typeof UpdateReservationStatusDTOSchema>
type CreateReviewDTO = z.infer<typeof CreateReviewDTOSchema>

export {
  createReservationDTOSchema, type CreateReservationDTO,
  GetReservationDTOSchema, type GetReservationDTO,
  UpdateReservationStatusDTOSchema, type UpdateReservationStatusDTO,
  CreateReviewDTOSchema, type CreateReviewDTO,
  UserRole

}
