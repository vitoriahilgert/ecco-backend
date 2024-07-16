import { User } from '@prisma/client'
import { UsersRepositories } from '../../repostiories/users-repository'
import { UserNotFound } from '../errors/user-errors'

export class GetUniqueUserUseCase {
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(email: string): Promise<User> {
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }

    return user
  }
}
