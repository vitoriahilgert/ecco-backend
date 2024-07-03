import { $Enums, Prisma, User } from "@prisma/client"
import { prisma } from "../../lib/prisma"
import { UsersRepositories } from "../users-repository"

export class PrismaUsersRepository implements UsersRepositories {
    findMany(): Promise<User[]> {
        return prisma.user.findMany()
    }
    async validateDocument(documentFront: string, documentBack: string, documentType: string): Promise<boolean | null> {
        return true
    }
    async findbyEmail(email: string): Promise<{ email: string; profilePicture: string | null; phoneNumber: string; password: string; fullName: string; documentFront: string | null; documentBack: string | null; documentType: $Enums.UserDocumentType | null; verified: boolean } | null> {
        return prisma.user.findUnique({
            where: {
                email
            }
        })
    }
    async create(data: Prisma.UserCreateInput) {
        return prisma.user.create({
            data
        })
    }
    async delete(email: string): Promise<null> {
        await prisma.user.delete({
            where: {
                email
            }
        })
        return null
    }
}
