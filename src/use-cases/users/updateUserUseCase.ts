import { User } from '@prisma/client'
import { UsersRepositories } from '../../repostiories/users-repository'
import { UserNotFound } from '../errors/user-errors'
import { UpdateUserDTO } from '../../dtos/user/user-dto'

export class UpdateUserUseCase {
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(email: string, data: UpdateUserDTO): Promise<User> {
    const user = await this.usersRepositories.findbyEmail(email)
    const validateDocument = await this.usersRepositories.validateDocument(
      data.documentFront,
      data.documentBack,
      data.documentType,
    )
    if (!user) {
      throw new UserNotFound()
    }
    if (!validateDocument) {
      data.verified = false
    } else {
      data.verified = true
    }

    const updateUser = await this.usersRepositories.update(email, data)
    return updateUser
  }
}
