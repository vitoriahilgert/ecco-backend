import { Reservation, User } from '@prisma/client'
import { UsersRepositories } from '../../repository/usersRepository'
import { UserNotFound } from '../errors/userErrors'
import { ReservationRepository } from '../../repository/reservationRepository'

export class GetUniqueUserUseCase {
  constructor(private usersRepositories: UsersRepositories) { }

  async execute(email: string): Promise<User> {
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }

    return user
  }
}
