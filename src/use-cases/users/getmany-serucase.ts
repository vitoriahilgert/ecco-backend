import { hash } from "bcryptjs";
import { CreateUserDTO } from "../../dtos/user/user-dto";
import { UsersRepositories } from "../../repostiories/users-repository";
import { UserAlreadyExists, UserError, UserNotFound } from "../errors/user-errors";
import { User } from "@prisma/client";

export class GetManyUserUseCase {
    constructor(private usersRepositories: UsersRepositories) {}

    async execute(): Promise<User[]> {
        const users = await this.usersRepositories.findMany()
        return users
    }
}