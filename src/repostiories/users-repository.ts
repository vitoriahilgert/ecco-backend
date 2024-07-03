import {prisma} from '../lib/prisma'
import {Prisma, User} from '@prisma/client'

export interface UsersRepositories {
    findbyEmail(email:string): Promise<User | null>
    create(data: Prisma.UserCreateInput): Promise<User>
    validateDocument(documentFront: string, documentBack: string, documentType: string): Promise<boolean | null>

    // async findUnique(where: Prisma.UserWhereUniqueInput): Promise<Prisma.User | null> {
    //     return prisma.user.findUnique({where})
    // }
}