import { UsersRepositories } from '../../repository/usersRepository'
import { User } from '@prisma/client'

export class GetManyUserUseCase {
  constructor(private usersRepositories: UsersRepositories) { }

  async execute(): Promise<User[]> {
    const users = await this.usersRepositories.findMany()
    return users
  }
}
