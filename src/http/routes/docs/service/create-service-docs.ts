import { MIN_PRICE } from '../../../../dtos/service/service-dto';

export function createServiceDocs() {
    const schema = {
        description: 'Create a new service',
        summary: 'Create a new service',
        tags: ['Service'],
        body: {
            type: 'object',
            required: ['userEmail', 'subCategoryId'],
            properties: {
                maxPrice: {
                    type: 'number',
                    minimum: MIN_PRICE,
                    nullable: true
                },
                minPrice: {
                    type: 'number',
                    minimum: MIN_PRICE,
                    nullable: true
                },
                fixedPrice: {
                    type: 'number',
                    minimum: MIN_PRICE,
                    nullable: true
                },
                subCategoryId: {
                    type: 'string',
                    format: 'uuid'
                },
                userEmail: {
                    type: 'string',
                    format: 'email'
                },
                id: {
                    type: 'string',
                    format: 'uuid'
                }
            },
        },
        response: {
            201: {
                description: 'Service created successfully',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    createdAt: { type: 'string', format: 'date-time' },
                    maxPrice: { type: 'number', nullable: true },
                    minPrice: { type: 'number', nullable: true },
                    fixedPrice: { type: 'number', nullable: true },
                    subCategoryId: { type: 'string' },
                    userEmail: { type: 'string' },
                },
            },
            400: {
                description: 'Bad Request',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'A price must be informed.' },
                    { message: 'The price must be informed as a range OR as a fixed value, it cannot be both.' },
                    { message: 'The full price range needs to be informed.' },
                    { message: 'The minimum price must be smaller than the maximum price.' },
                ]
            },
            404: {
                description: 'Not Found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'User does not exist.' },
                    { message: 'SubCategory does not exist.' },
                ]
            },
        },
    }
    return schema
}
