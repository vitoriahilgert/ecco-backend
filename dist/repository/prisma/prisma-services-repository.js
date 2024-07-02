"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaServicesRepository = void 0;
const prisma_1 = require("../../lib/prisma");
class PrismaServicesRepository {
    async create(data) {
        const service = await prisma_1.prisma.service.create({
            data
        });
        return service;
    }
}
exports.PrismaServicesRepository = PrismaServicesRepository;
