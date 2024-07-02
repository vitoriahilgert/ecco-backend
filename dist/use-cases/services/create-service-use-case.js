"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateServiceUseCase = void 0;
const prisma_1 = require("../../lib/prisma");
const service_error_1 = require("../errors/service-error");
class CreateServiceUseCase {
    constructor(servicesRepository) {
        this.servicesRepository = servicesRepository;
    }
    async execute(data) {
        const { fixedPrice, minPrice, maxPrice, subCategoryId, userEmail } = data;
        const userExists = await prisma_1.prisma.user.findUnique({
            where: { email: userEmail }
        });
        if (!userExists) {
            throw new service_error_1.ServiceError("User not found", 404);
        }
        const subCategoryExists = await prisma_1.prisma.subCategory.findUnique({
            where: { id: subCategoryId }
        });
        if (!subCategoryExists) {
            throw new service_error_1.ServiceError("SubCategory not found", 404);
        }
        if (minPrice == undefined && maxPrice == undefined && fixedPrice == null) {
            throw new service_error_1.ServiceError("A price must be informed", 409);
        }
        if ((minPrice != undefined && maxPrice == undefined) || (minPrice == undefined && maxPrice != undefined)) {
            throw new service_error_1.ServiceError("The full price range needs to be informed", 409);
        }
        if ((minPrice != undefined && maxPrice != undefined) && (minPrice > maxPrice)) {
            throw new service_error_1.ServiceError("The minimium price cannot be bigger than the maximum price", 409);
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
        });
        return createdService;
    }
}
exports.CreateServiceUseCase = CreateServiceUseCase;
/*
model Service {
  id         String   @id @default(uuid())
  createdAt  DateTime @default(now())
  maxPrice   Decimal? @db.Decimal
  minPriced  Decimal? @db.Decimal
  fixedPrice Decimal? @db.Decimal

  // Subcategory
  subCategory   SubCategory @relation(fields: [subCategoryId], references: [id])
  subCategoryId String

  // User
  user      User   @relation(fields: [userEmail], references: [email])
  userEmail String

  reservations Reservation[] // contém reservas

  serviceDays ServiceDay[] // contém dias de serviço

  @@map("services")
}
*/ 
