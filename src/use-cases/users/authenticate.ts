import { compare } from "bcryptjs"
import { UsersRepositories } from "../../repostiories/users-repository"
import { InvalidCredentialsError } from "../errors/user-errors"
import { User } from "@prisma/client"

interface AuthenticateRequest{
    email: string
    password: string
}

interface AuthenticateResponse{
    user: User
}

export class authenticateUseCase{
    constructor(private usersRepository: UsersRepositories){}

    async execute({email, password}:AuthenticateRequest): Promise<AuthenticateResponse>{
        const user = await this.usersRepository.findbyEmail(email)

        if(!user){
            throw new InvalidCredentialsError()
        }
        const doesPasswordMatch = await compare (password, user.password)

        if(!doesPasswordMatch){
            throw new InvalidCredentialsError()
        }

        return {
            user,
        }
    }
}