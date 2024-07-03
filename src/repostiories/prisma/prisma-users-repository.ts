import { $Enums, Prisma } from "@prisma/client"
import { prisma } from "../../lib/prisma"
import { UsersRepositories } from "../users-repository"

export class PrismaUsersRepository implements UsersRepositories {
    validateDocument(documentFront: string, documentBack: string, documentType: string): Promise<boolean | null> {
        throw new Error("Method not implemented.");
    }
    findbyEmail(email: string): Promise<{ email: string; profilePicture: string | null; phoneNumber: string; password: string; fullName: string; documentFront: string | null; documentBack: string | null; documentType: $Enums.UserDocumentType | null; verified: boolean } | null> {
        throw new Error("Method not implemented.")
    }
    async create(data: Prisma.UserCreateInput) {
        const user = await prisma.user.create({
            data
        })
        return user
    }
}
