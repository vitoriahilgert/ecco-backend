import { User } from "@prisma/client";
import { UsersRepositories } from "../../repostiories/users-repository";
import { DocumentAlreadyVerified, MissingData, UserNotFound } from "../errors/user-errors";
import { ValidateDocumentDTO } from "../../dtos/user/validate-document-dto";

export class ValidateDocumentUseCase {
    constructor(private usersRepositories: UsersRepositories) { }

    async execute(email: string, data: ValidateDocumentDTO): Promise<void> {
        const user = await this.usersRepositories.findbyEmail(email)

        if (!user) {
            throw new UserNotFound()
        }

        if (user.verified) {
            throw new DocumentAlreadyVerified()
        }

        if (data.documentBack === undefined || data.documentFront === undefined
            || data.documentType === undefined
        ) {
            throw new MissingData()
        }

        await this.usersRepositories.validateDocument(
            user.email,
            data.documentBack,
            data.documentFront,
            data.documentType,
        )
    }
}