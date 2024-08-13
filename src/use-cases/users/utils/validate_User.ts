import { hash } from 'bcryptjs'
import { CreateUserDTO } from '../../../dtos/user/userDTO'
import {
  MissingFieldsError,
  PhoneError,
  PasswordError,
  FullnameError,
  UserAlreadyExists,
  FullnameIsRequired,
  PhoneAlreadyExists
} from '../../errors/userErrors'
import { UsersRepositories } from '../../../repository/usersRepository'

export async function validateCreateUser(data: CreateUserDTO, usersRepositories: UsersRepositories) {
  const {
    email,
    password,
    phoneNumber,
    fullName,
  } = data

  const missingFields = []
  if (!email) missingFields.push('email')
  if (!password) missingFields.push('password')
  if (!phoneNumber) missingFields.push('phoneNumber')

  if (missingFields.length > 0) {
    throw new MissingFieldsError(missingFields)
  }

  if (phoneNumber.length < 11) {
    throw new PhoneError()
  }
  if (password.length < 6) {
    throw new PasswordError()
  }
  if (fullName.length < 6) {
    throw new FullnameError()
  }

  const userWithSameEmail = await usersRepositories.findbyEmail(email)
  const fullname = await usersRepositories.isFullname(fullName)
  const phoneNumberExists = await usersRepositories.findbyPhoneNumber(phoneNumber)

  if (userWithSameEmail) {
    throw new UserAlreadyExists()
  }

  if (fullname === false) {
    throw new FullnameIsRequired()
  }

  if (phoneNumberExists) {
    throw new PhoneAlreadyExists()
  }
}
