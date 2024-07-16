import { Prisma, Reservation } from '@prisma/client'

export interface ReservationRepository {
  create(data: Prisma.ReservationCreateInput): Promise<Reservation>
  findMany(): Promise<Reservation[]>
  delete(id: string): Promise<void>
  findbyId(id: string): Promise<Reservation | null>
  update(id: string, data: Prisma.ReservationUpdateInput): Promise<Reservation>
  findUnique(id: string): Promise<Reservation | null>
}
