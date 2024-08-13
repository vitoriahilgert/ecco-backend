import { Reservation } from '@prisma/client'
import { CreateReservationDTO } from '../../dtos/reservation/reservationDTO'
import { ReservationRepository } from '../../repository/reservationRepository'
import { IdReservationNotFoundError } from '../errors/reservationError'
import { UsersRepositories } from '../../repository/usersRepository'
import { ServiceRepository } from '../../repository/servicesRepository'
import { validateTimes } from './utils/validateTimes'
import { ServiceWithRelations } from '../../repository/prisma/prismaServicesRepository'
import { UserNotFound } from '../errors/userErrors'
import { ServiceNotFound } from '../errors/serviceError'

export class UpdateReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository,
    private userRepository: UsersRepositories,
    private serviceRepository: ServiceRepository
  ) { }

  async execute(id: string, data: CreateReservationDTO): Promise<Reservation> {
    const _id = await this.reservationRepositories.findById(id)
    const { userEmail, serviceId, startingTime, endTime } = data
    const user = await this.userRepository.findbyEmail(userEmail)
    const service = await this.serviceRepository.findById(serviceId) as ServiceWithRelations
    if (!_id) {
      throw new IdReservationNotFoundError()
    }
    if (!user) {
      throw new UserNotFound()
    }
    if (!service) {
      throw new ServiceNotFound()
    }
    await validateTimes(service, startingTime, endTime)
    const userUpdate = await this.reservationRepositories.update(id, data)
    return userUpdate
  }
}
