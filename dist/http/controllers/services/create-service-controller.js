"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createService = createService;
const service_dto_1 = require("../../../dtos/service/service-dto");
const create_service_use_case_1 = require("../../../use-cases/services/create-service-use-case");
const prisma_services_repository_1 = require("../../../repository/prisma/prisma-services-repository");
const service_error_1 = require("../../../use-cases/errors/service-error");
async function createService(request, reply) {
    const createBodySchema = service_dto_1.createServiceDTOSchema.parse(request.body);
    try {
        const servicesRepository = new prisma_services_repository_1.PrismaServicesRepository();
        const createServiceUseCase = new create_service_use_case_1.CreateServiceUseCase(servicesRepository);
        await createServiceUseCase.execute(createBodySchema);
        return reply.status(201).send();
    }
    catch (error) {
        if (error instanceof service_error_1.ServiceError) {
            reply.status(error.status).send({
                message: error.message
            });
        }
    }
}
