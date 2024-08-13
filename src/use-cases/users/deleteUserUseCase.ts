import { UsersRepositories } from '../../repository/usersRepository'
import { UserNotFound } from '../errors/userErrors'

export class DeleteUserUseCase {
  constructor(private usersRepositories: UsersRepositories) { }

  async execute(email: string): Promise<void> {
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }

    await this.usersRepositories.delete(email)
  }
}
