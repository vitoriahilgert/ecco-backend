import { hash } from "bcryptjs";
import { CreateUserDTO } from "../../dtos/user/user-dto";
import { UsersRepositories } from "../../repostiories/users-repository";
import { UserAlreadyExists, UserError, UserNotFound } from "../errors/user-errors";
import { User } from "@prisma/client";

export class DeleteUserUseCase {
    constructor(private usersRepositories: UsersRepositories) {}

    async execute(email: string): Promise<void> {
    
        const user = await this.usersRepositories.findbyEmail(email)
    
        if(!user){
            throw new UserNotFound();
        }
    
        await this.usersRepositories.delete(email);
    }
}