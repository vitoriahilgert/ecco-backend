import { User } from '@prisma/client'
import { UsersRepositories } from '../../repository/usersRepository'
import { UserNotFound } from '../errors/userErrors'
import { UpdateUserDTO } from '../../dtos/user/userDTO'

export class UpdateUserUseCase {
  constructor(private usersRepositories: UsersRepositories) { }

  async execute(email: string, data: UpdateUserDTO): Promise<User> {
    const user = await this.usersRepositories.findbyEmail(email)
    if (!user) {
      throw new UserNotFound()
    }

    const updateUser = await this.usersRepositories.update(email, data)
    return updateUser
  }
}
