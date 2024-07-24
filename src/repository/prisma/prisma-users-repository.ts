import { Prisma, User } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { UsersRepositories } from '../../repository/users-repository'

export class PrismaUsersRepository implements UsersRepositories {
  isFullname(fullname: string | undefined | null): Promise<boolean> {
    if (fullname !== null && fullname !== undefined) {
      return Promise.resolve(true)
    } else {
      return Promise.resolve(false)
    }
  }

  findMany(): Promise<User[]> {
    return prisma.user.findMany()
  }

  async validateDocument(
    documentFront: string | undefined | null,
    documentBack: string | undefined | null,
    documentType: string | undefined | null,
  ): Promise<boolean> {
    if (
      (documentType === 'RG' ||
        documentType === 'CPF' ||
        documentType === 'CNH') &&
      documentBack &&
      documentFront
    ) {
      return true
    } else {
      return false
    }
  }

  async findbyEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: {
        email,
      },
    })
  }

  async create(data: Prisma.UserCreateInput) {
    return prisma.user.create({
      data,
    })
  }

  async delete(email: string): Promise<null> {
    await prisma.user.delete({
      where: {
        email,
      },
    })
    return null
  }

  async update(email: string, data: Prisma.UserUpdateInput): Promise<User> {
    console.log(data)
    return prisma.user.update({
      where: {
        email,
      },
      data,
    })
  }

  async findbyPhoneNumber(phoneNumber: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: {
        phoneNumber,
      },
    })
  }

  // async getUnique(email: string): Promise<User> {
  //   return prisma.user.findUnique({
  //     where: {
  //       email,
  //     }
  //   })
  // }
}
