import { MIN_PRICE } from '../../../../dtos/service/service-dto';

export function createServiceDocs() {
    const schema = {
        description: 'Create a new service',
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
                    id: { type: 'string' },
                    serviceId: { type: 'string' },
                    subCategoryId: { type: 'string' },
                    userEmail: { type: 'string' },
                    maxPrice: { type: 'number', nullable: true },
                    minPrice: { type: 'number', nullable: true },
                    fixedPrice: { type: 'number', nullable: true },
                },
            },
            400: {
                description: 'Bad Request',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { summary: 'A price must be informed.', value: { message: 'A price must be informed.' } },
                    { summary: 'The price must be informed as a range OR as a fixed value, it cannot be both.', value: { message: 'The price must be informed as a range OR as a fixed value, it cannot be both.' } },
                    { summary: 'The full price range needs to be informed.', value: { message: 'The full price range needs to be informed.' } },
                    { summary: 'The minimum price must be smaller than the maximum price.', value: { message: 'The minimum price must be smaller than the maximum price.' } },
                ]
            },
            404: {
                description: 'Not Found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { summary: 'User does not exist.', value: { message: 'User does not exist.' } },
                    { summary: 'SubCategory does not exist.', value: { message: 'SubCategory does not exist.' } },
                ]
            },
        },
    }
    return schema
}
