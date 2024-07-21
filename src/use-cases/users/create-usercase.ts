import { hash } from 'bcryptjs'
import { CreateUserDTO } from '../../dtos/user/user-dto'
import { UsersRepositories } from '../../repository/users-repository'
import { UserAlreadyExists, FullnameIsRequired, MissingFieldsError, PhoneAlreadyExists, PhoneError, PasswordError, FullnameError } from '../errors/user-errors'
import { User } from '@prisma/client'
import { validateCreateUser } from './utils/validate_User'

export class CreateUserUseCase {
  // eslint-disable-next-line no-useless-constructor
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(data: CreateUserDTO): Promise<User> {
    await validateCreateUser(data, this.usersRepositories) // Chama a função de validação

    const { email, profilePicture, password, phoneNumber, fullName } = data
    const password_hash = await hash(password, 6)
  
    const createUser = await this.usersRepositories.create({
      email,
      profilePicture,
      password: password_hash,
      phoneNumber,
      fullName
    })
    return createUser
  }
}
