import { Prisma, Reservation } from '@prisma/client'
import { CreateReservationDTO, CreateReviewDTO, UpdateReservationStatusDTO, UserRole } from '../dtos/reservation/reservation-dto'
export interface ReservationRepository {
  create(data: CreateReservationDTO): Promise<Reservation>

  create(data: CreateReservationDTO): Promise<Reservation>
  findMany(): Promise<Reservation[]>
  delete(id: string): Promise<void>
  findById(id: string): Promise<Reservation | null>
  update(id: string, data: Prisma.ReservationUpdateInput): Promise<Reservation>
  updateStatus(id: string, data: UpdateReservationStatusDTO): Promise<Reservation>
  findUnique(id: string): Promise<Reservation | null>
  removeByService(serviceId: string): Promise<void>
  findAvaliationAverage(email: string): Promise<number>
  findAvaliationAverageProvider(email: string): Promise<number>
  createReview(role: UserRole, data: CreateReviewDTO): Promise<Reservation>
}
