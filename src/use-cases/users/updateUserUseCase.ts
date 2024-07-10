import { User } from '@prisma/client'
import { UsersRepositories } from '../../repostiories/users-repository'
import { UserNotFound } from '../errors/user-errors'
import { createUpdateDTOSchema } from '../../dtos/user/update-dto'

export class UpdateUserUseCase {
  constructor(private usersRepositories: UsersRepositories) { }

  async execute(email: string, data: User): Promise<User> {
    const registerBodySchema = createUpdateDTOSchema.parse(data)
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }

    const updateUser = await this.usersRepositories.update(email, data)
    return updateUser
  }
}
