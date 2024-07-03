import { UsersRepositories } from "../repostiories/users-repository"
import { InvalidCredentialsError, ResourceNotFound } from "./errors/user-errors"
import { User } from "@prisma/client"

interface GetUserProfileRequest{
    email:string
}

interface GetUserProfileResponse{
    user: User
}

export class GetUserProfileUseCase{
    constructor(private usersRepository: UsersRepositories){}

    async execute({email}:GetUserProfileRequest): Promise<GetUserProfileResponse>{
        const user = await this.usersRepository.findbyEmail(email)

        if(!user){
            throw new ResourceNotFound()
        }

        return {
            user,
        }
    }
}