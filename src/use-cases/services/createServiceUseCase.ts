import { type Service } from "@prisma/client";
import { CreateServiceDTO } from "../../dtos/service/serviceDTO";
import { ServiceRepository } from "../../repository/servicesRepository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/apiError";
import { SubCategoryRepository } from "../../repository/subCategoriesRepository";
import { UsersRepositories } from "../../repository/usersRepository";

export class CreateServiceUseCase {
    constructor(private servicesRepository: ServiceRepository,
        private subCategoriesRepository: SubCategoryRepository,
        private usersRepository: UsersRepositories
    ) { }

    async execute(data: CreateServiceDTO): Promise<Service> {
        const {
            fixedPrice,
            minPrice,
            maxPrice,
            subCategoryId,
            userEmail
        } = data

        const user = await this.usersRepository.findbyEmail(userEmail)

        if (!user) {
            throw new ServiceError("User does not exist.", 404)
        }

        const subCategory = await this.subCategoriesRepository.findById(subCategoryId)

        if (!subCategory) {
            throw new ServiceError("SubCategory does not exist.", 404)
        }

        if (minPrice === undefined && maxPrice === undefined && fixedPrice === undefined) {
            throw new ServiceError("A price must be informed.", 400)
        }

        if (minPrice !== undefined && maxPrice !== undefined && fixedPrice !== undefined) {
            throw new ServiceError("The price must be informed as a range OR as a fixed value, it cannot be both.", 400)
        }

        if ((minPrice !== undefined && maxPrice === undefined) || (minPrice === undefined && maxPrice !== undefined)) {
            throw new ServiceError("The full price range needs to be informed.", 400)
        }

        if ((minPrice !== undefined && maxPrice !== undefined) && (minPrice > maxPrice)) {
            throw new ServiceError("The minimium price must be smaller than the maximum price.", 400)
        }

        const createdService = await this.servicesRepository.create({
            ...data
        })
        return createdService
    }
}