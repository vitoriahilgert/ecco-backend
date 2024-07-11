import { hash } from 'bcryptjs'
import { CreateUserDTO } from '../../dtos/user/user-dto'
import { UsersRepositories } from '../../repostiories/users-repository'
import { UserAlreadyExists, FullnameIsRequired } from '../errors/user-errors'
import { User } from '@prisma/client'

export class CreateUserUseCase {
  // eslint-disable-next-line no-useless-constructor
  constructor(private usersRepositories: UsersRepositories) {}

  async execute(data: CreateUserDTO): Promise<User> {
    const {
      email,
      profilePicture,
      password,
      phoneNumber,
      fullName,
      documentFront,
      documentBack,
      documentType,
      verified,
    } = data

    const password_hash = await hash(password, 6)

    const userWithSameEmail = await this.usersRepositories.findbyEmail(email)

    const fullname = await this.usersRepositories.isFullname(fullName)

    if (userWithSameEmail) {
      throw new UserAlreadyExists()
    }

    if (fullname === false) {
      throw new FullnameIsRequired()
    }

    let validation = verified
    if (documentFront && documentBack && documentType) {
      const validateDocument = await this.usersRepositories.validateDocument(
        documentBack,
        documentFront,
        documentType,
      )

      if (validateDocument) {
        validation = true
      } else {
        validation = false
      }
    }
    const createUser = await this.usersRepositories.create({
      email,
      profilePicture,
      password: password_hash,
      phoneNumber,
      fullName,
      documentFront,
      documentBack,
      documentType,
      verified: validation,
    })
    return createUser
  }
}
