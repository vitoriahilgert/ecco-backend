export function searchServiceDocs() {
    const schema = {
        description: 'Get a list of services by category, subCategory (optional) and date range',
        summary: 'Get a list of services by category, subCategory (optional) and date range',
        tags: ['Service'],
        querystring: {
            type: 'object',
            properties: {
                categoryId: { type: 'string', format: 'uuid' },
                startingDate: { type: 'string', format: 'date-time' },
                endDate: { type: 'string', format: 'date-time' },
                subCategoryId: { type: 'string', format: 'uuid', nullable: true },
            },
        },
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
            },
            400: {
                description: 'Bad request due to validation errors',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'SubCategory does not match the informed category' },
                ],
            },
            404: {
                description: 'Category or SubCategory not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Category does not exist.' },
                    { message: 'SubCategory does not exist.' },
                ],
            },
        },
    }
    return schema
}
