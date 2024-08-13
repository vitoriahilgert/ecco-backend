import { UsersRepositories } from '../../repository/usersRepository'
import { ResourceNotFound } from '../errors/userErrors'
import { User } from '@prisma/client'

export class GetUserProfileUseCase {
  constructor(private usersRepository: UsersRepositories) { }

  async execute(email: string): Promise<User> {
    const user = await this.usersRepository.findbyEmail(email)

    if (!user) {
      throw new ResourceNotFound()
    }

    return user
  }
}
