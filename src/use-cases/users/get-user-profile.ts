import { UsersRepositories } from '../../repostiories/users-repository'
import { ResourceNotFound } from '../errors/user-errors'
import { User } from '@prisma/client'

export class GetUserProfileUseCase {
  constructor(private usersRepository: UsersRepositories) {}

  async execute(email: string): Promise<User> {
    const user = await this.usersRepository.findbyEmail(email)

    if (!user) {
      throw new ResourceNotFound()
    }

    return user
  }
}
