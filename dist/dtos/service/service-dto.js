"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServiceDTOSchema = void 0;
const zod_1 = require("zod");
const MIN_PRICE = 0.01;
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const createServiceDTOSchema = zod_1.z.object({
    maxPrice: zod_1.z.number().min(MIN_PRICE).optional(),
    minPrice: zod_1.z.number().min(MIN_PRICE).optional(),
    fixedPrice: zod_1.z.number().min(MIN_PRICE).optional(),
    subCategoryId: zod_1.z.string().regex(uuidRegex, "Id must be in a UUID format"),
    userEmail: zod_1.z.string().email()
});
exports.createServiceDTOSchema = createServiceDTOSchema;
