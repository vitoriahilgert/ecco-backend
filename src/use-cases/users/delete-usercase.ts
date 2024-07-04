import { UsersRepositories } from '../../repostiories/users-repository'
import { UserNotFound } from '../errors/user-errors'

export class DeleteUserUseCase {
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(email: string): Promise<void> {
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }

    await this.usersRepositories.delete(email)
  }
}
