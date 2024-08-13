import { FastifyReply, FastifyRequest } from "fastify";
import { searchServiceDTOSchema } from "../../../dtos/service/serviceDTO";
import { PrismaServicesRepository } from "../../../repository/prisma/prismaServicesRepository";
import { PrismaSubCategoryRepository } from "../../../repository/prisma/prismaSubCategoriesRepository";
import { PrismaCategoryRepository } from "../../../repository/prisma/prismaCategoryRepository";
import { SearchServiceUseCase } from "../../../use-cases/services/searchServiceUseCase";
import { CategoryError } from "../../../use-cases/errors/categoryError";
import { SubCategoryError } from "../../../use-cases/errors/subCategoryError";

export async function searchService(request: FastifyRequest, reply: FastifyReply) {
    try {
        const data = searchServiceDTOSchema.parse(request.query)
        const servicesRepository = new PrismaServicesRepository()
        const categoriesRepository = new PrismaCategoryRepository()
        const subCategoriesRepository = new PrismaSubCategoryRepository()
        const searchServiceUseCase = new SearchServiceUseCase(servicesRepository, categoriesRepository, subCategoriesRepository)
        const services = await searchServiceUseCase.execute(data)
        return reply.status(200).send(services)
    } catch (error) {
        if (error instanceof CategoryError || error instanceof SubCategoryError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }


}