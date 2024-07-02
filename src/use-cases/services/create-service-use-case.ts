import { type Service, SubCategory, SubCategoryName } from "@prisma/client";
import { CreateServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { PrismaServicesRepository } from "../../repository/prisma/prisma-services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/service-error";

export class CreateServiceUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(data: CreateServiceDTO): Promise<Service> {
        const {
            fixedPrice,
            minPrice,
            maxPrice,
            subCategoryId,
            userEmail
        } = data

        const userExists = await prisma.user.findUnique({
            where: { email: userEmail }
        })

        if (!userExists) {
            throw new ServiceError("User not found", 404)
        }

        const subCategoryExists = await prisma.subCategory.findUnique({
            where: { id: subCategoryId }
        })

        if (!subCategoryExists) {
            throw new ServiceError("SubCategory not found", 404)
        }

        if (minPrice == undefined && maxPrice == undefined && fixedPrice == null) {
            throw new ServiceError("A price must be informed", 409)
        }

        if ((minPrice != undefined && maxPrice == undefined) || (minPrice == undefined && maxPrice != undefined)) {
            throw new ServiceError("The full price range needs to be informed", 409)
        }

        if ((minPrice != undefined && maxPrice != undefined) && (minPrice > maxPrice)) {
            throw new ServiceError("The minimium price cannot be bigger than the maximum price", 409)
        }

        const createdService = await this.servicesRepository.create({
            fixedPrice: data.fixedPrice,
            maxPrice: data.maxPrice,
            minPrice: data.minPrice,
            subCategory: {
                connect: {
                    id: data.subCategoryId
                },
            },
            user: {
                connect: {
                    email: data.userEmail
                }
            }
        })
        return createdService
    }
}