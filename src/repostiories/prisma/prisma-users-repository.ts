import { Prisma, User } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { UsersRepositories } from '../users-repository'

export class PrismaUsersRepository implements UsersRepositories {
  isValidateDocument(
    documentFront: string | undefined | null,
    documentBack: string | undefined | null,
    documentType: string | undefined | null,
  ): Promise<boolean> {
    if (
      documentType === ('CPF' || 'RG' || 'Passaport') &&
      documentBack &&
      documentFront
    ) {
      return Promise.resolve(true)
    } else {
      return Promise.resolve(false)
    }
  }

  findMany(): Promise<User[]> {
    return prisma.user.findMany()
  }

  async validateDocument(
    email: string,
    documentFront: string,
    documentBack: string,
    documentType: string,
  ): Promise<boolean | null> {
    if (
      documentType ===
      (('CPF' || 'RG' || 'Passaport') && documentBack && documentFront)
    ) {
      await prisma.user.update({
        where: { email },
        data: { verified: true },
      });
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
    return prisma.user.update({
      where: {
        email,
      },
      data,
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
