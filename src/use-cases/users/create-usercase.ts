import { hash } from "bcryptjs";
import { prisma } from "../../lib/prisma";
import { CreateUserDTO } from "../../dtos/user/user-dto";
import { UsersRepositories } from "../../repostiories/users-repository";
import { UserError } from "../errors/user-errors";
import { User } from "@prisma/client";

export class CreateUserUseCase {
    constructor(private UsersRepositories: UsersRepositories) {}

    async execute(data: CreateUserDTO): Promise<User> {
        const{
            email,
            profilePicture,
            password,   
            phoneNumber,
            fullName,
            documentFront,
            documentBack,
            documentType,
            verified,
        } = data;

        const password_hash = await hash(password, 6);

        const userWithSameEmail = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if(userWithSameEmail){
            throw new UserError("User already exists", 409)
        }

        let validation = verified;
        if (documentFront && documentBack && documentType) {
            const validateDocument = await prisma.user.findFirst({
                where: {
                    AND: [
                        { documentFront },
                        { documentBack },
                        { documentType }
                    ]
                }
            });

            if (validateDocument) {
                validation = true;
            }
        }
        const createUser = await this.UsersRepositories.create({
            email,
            profilePicture,
            password: password_hash,
            phoneNumber,
            fullName,
            documentFront,
            documentBack,
            documentType,
            verified: validation,
        });
        return createUser;
    }
}