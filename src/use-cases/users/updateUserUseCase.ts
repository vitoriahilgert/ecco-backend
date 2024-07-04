import { User } from '@prisma/client'
import { UsersRepositories } from '../../repostiories/users-repository'
import { UserNotFound } from '../errors/user-errors'
import { createUserDTOSchema } from '../../dtos/user/user-dto'

export class UpdateUserUseCase {
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(email: string, data: User): Promise<User> {
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }
    const registerBodySchema = createUserDTOSchema.parse(data)

    const updateUser = await this.usersRepositories.update(email, {
      ...registerBodySchema,
      profilePicture: registerBodySchema.profilePicture || null,
    })
    return updateUser
  }
}
