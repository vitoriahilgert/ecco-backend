import { Prisma, User } from '@prisma/client'

export interface UsersRepositories {
  findbyEmail(email: string): Promise<User | null>

  create(data: Prisma.UserCreateInput): Promise<User>

  validateDocument(
    email: string,
    documentFront: string | undefined | null,
    documentBack: string | undefined | null,
    documentType: string | undefined | null,
  ): Promise<boolean | null>

  delete(email: string): Promise<null>

  findMany(): Promise<User[]>

  update(email: string, data: Prisma.UserUpdateInput): Promise<User>

  isValidateDocument(
    documentFront: string,
    documentBack: string,
    documentType: string,
  ): Promise<boolean>

  // async findUnique(where: Prisma.UserWhereUniqueInput): Promise<Prisma.User | null> {
  //     return prisma.user.findUnique({where})
  // }
}
