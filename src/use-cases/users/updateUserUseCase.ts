import { User } from '@prisma/client'
import { UsersRepositories } from '../../repostiories/users-repository'
import { UserNotFound } from '../errors/user-errors'
import { createUpdateDTOSchema } from '../../dtos/user/update-dto'

export class UpdateUserUseCase {
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(email: string, data: User): Promise<User> {
    const registerBodySchema = createUpdateDTOSchema.parse(data)
    const user = await this.usersRepositories.findbyEmail(email)
    const validateDocument = await this.usersRepositories.validateDocument(
      data.documentBack,
      data.documentFront,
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
