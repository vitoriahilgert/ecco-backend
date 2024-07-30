/* eslint-disable no-useless-constructor */
import { compare } from 'bcryptjs'
import { UsersRepositories } from '../../repository/users-repository'
import { InvalidCredentialsError } from '../errors/user-errors'
import * as jwt from 'jsonwebtoken'

interface AuthenticateRequest {
  email: string
  password: string
}

interface AuthenticateResponse {
  token: string
}

export class AuthenticateUserUseCase {
  constructor(private usersRepository: UsersRepositories) { }

  async execute({
    email,
    password,
  }: AuthenticateRequest): Promise<AuthenticateResponse> {
    const user = await this.usersRepository.findbyEmail(email)

    if (!user) {
      throw new InvalidCredentialsError()
    }

    const doesPasswordMatch = await compare(password, user.password)

    if (!doesPasswordMatch) {
      throw new InvalidCredentialsError()
    }

    const token = jwt.sign({}, 'secret-key', {
      subject: user.email,
      expiresIn: '1d', // Tempo de expiração do token
    })
    console.log(token)
    return {
      token,
    }
  }
}
