import {prisma} from '../lib/prisma'
import {Prisma} from '@prisma/client'

export class PrismaUserRepositories {
    async create(data: Prisma.UserCreateInput): Promise<void> {
        await prisma.user.create({data})
    }

    async delete(where: Prisma.UserWhereUniqueInput): Promise<void> {
        await prisma.user.delete({where})
    }

    // async findUnique(where: Prisma.UserWhereUniqueInput): Promise<Prisma.User | null> {
    //     return prisma.user.findUnique({where})
    // }
}