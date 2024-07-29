export function getServiceByIdDocs() {
    const schema = {
        description: 'Get a service by its ID',
        tags: ['Service'],
        params: {
            type: 'object',
            required: ['id'],
            properties: {
                id: {
                    type: 'string',
                    format: 'uuid'
                },
            },
        },
        response: {
            200: {
                description: 'Service details',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    createdAt: { type: 'string', format: 'date' },
                    serviceId: { type: 'string', format: 'uuid' },
                    subCategoryId: { type: 'string', format: 'uuid' },
                    userEmail: { type: 'string', format: 'email' },
                    maxPrice: { type: 'number', nullable: true },
                    minPrice: { type: 'number', nullable: true },
                    fixedPrice: { type: 'number', nullable: true },
                },
            },
            404: {
                description: 'Service not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { summary: 'Service does not exist.', value: { message: 'Service does not exist.' } },
                ]
            },
        },
    }
    return schema
}
