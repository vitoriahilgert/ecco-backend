import { Prisma } from "@prisma/client"
import { prisma } from "../../lib/prisma"
import { UsersRepositories } from "../users-repository"

export class PrismaUsersRepository implements UsersRepositories {
    async create(data: Prisma.UserCreateInput) {
        const user = await prisma.user.create({
            data
        })
        return user
    },

    async this.delete(data: Prisma.UserDeleteInput) {
        const user = await prisma.user.delete({
            data
        })
        return user
    }
}
