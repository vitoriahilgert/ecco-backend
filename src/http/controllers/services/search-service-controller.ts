import { FastifyReply, FastifyRequest } from "fastify";
import { searchServiceDTOSchema } from "../../../dtos/service/service-dto";
import { PrismaServicesRepository } from "../../../repository/prisma/prisma-services-repository";
import { PrismaSubCategoryRepository } from "../../../repository/prisma/prisma-subcategories-repository";
import { PrismaCategoryRepository } from "../../../repository/prisma/prisma-category-repository";
import { SearchServiceUseCase } from "../../../use-cases/services/search-service-use-case";
import { CategoryError } from "../../../use-cases/errors/category-error";
import { SubCategoryError } from "../../../use-cases/errors/subCategory-error";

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