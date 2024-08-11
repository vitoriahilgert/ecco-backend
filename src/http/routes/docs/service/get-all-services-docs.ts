import { date } from "zod"

export function getAllServicesDocs() {
    const schema = {
        description: 'Get all services',
        summary: 'Get all services',
        tags: ['Service'],
        response: {
            200: {
                description: 'A list of services',
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        createdAt: { type: 'string', format: 'date' },
                        serviceId: { type: 'string' },
                        subCategoryId: { type: 'string' },
                        userEmail: { type: 'string' },
                        maxPrice: { type: 'number', nullable: true },
                        minPrice: { type: 'number', nullable: true },
                        fixedPrice: { type: 'number', nullable: true },
                    },
                },
            }
        },
    }
    return schema
}
