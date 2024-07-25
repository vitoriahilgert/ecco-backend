import { Reservation } from '@prisma/client'
import { CreateReservationDTO, createReservationDTOSchema } from '../../dtos/reservation/reservation-dto'
import { ReservationRepository } from '../../repository/reservation-repository'
import { IdReservationNotFoundError, ReservationError } from '../errors/reservation-error'
import { UsersRepositories } from '../../repository/users-repository'
import { ServiceRepository } from '../../repository/services-repository'
import { ServiceError } from '../errors/api-error'
import { validateTimes } from './utils/validateTimes'
import { ServiceWithRelations } from '../../repository/prisma/prisma-services-repository'

export class UpdateReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository,
              private userRepository: UsersRepositories,
              private serviceRepository: ServiceRepository
  ) {}

  async execute(id: string, data: CreateReservationDTO): Promise<Reservation> {
    const _id = await this.reservationRepositories.findbyId(id)
    const {userEmail, serviceId, startingTime, endTime} = data
    const user = await this.userRepository.findbyEmail(userEmail)
    const service = await this.serviceRepository.findById(serviceId) as ServiceWithRelations
    if (!_id) {
      throw new IdReservationNotFoundError()
    } 
    if(!user){
      throw new ReservationError("User does not exist", 404)
    }
    if(!service){
      throw new ServiceError("Service does not exist", 404)
    }
    await validateTimes(service, startingTime, endTime)
      const userUpdate = await this.reservationRepositories.update(id, data)
      return userUpdate
  }
}
