import {prisma} from '../lib/prisma'
import {Prisma, User} from '@prisma/client'

export interface UsersRepositories {
    create(data: Prisma.UserCreateInput): Promise<User>
    delete(data: Prisma.UserDeleteInput): Promise<User>

    // async findUnique(where: Prisma.UserWhereUniqueInput): Promise<Prisma.User | null> {
    //     return prisma.user.findUnique({where})
    // }
}