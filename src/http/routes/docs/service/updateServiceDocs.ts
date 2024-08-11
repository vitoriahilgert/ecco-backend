import { MIN_PRICE } from "../../../../dtos/service/service-dto"

export function updateServiceDocs() {
    const schema = {
        description: 'Update a service by its ID',
        tags: ['Service'],
        summary: 'Update a service by id',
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
        body: {
            description: 'The body should include only the fields that need to be updated. Fields that are not provided will remain unchanged.',
            type: 'object',
            properties: {
                maxPrice: { type: 'number', minimum: MIN_PRICE, nullable: true },
                minPrice: { type: 'number', minimum: MIN_PRICE, nullable: true },
                fixedPrice: { type: 'number', minimum: MIN_PRICE, nullable: true },
                subCategoryId: { type: 'string', format: 'uuid', nullable: true },
            },
            examples: [
                {
                    summary: 'Update with price range',
                    value: {
                        maxPrice: 200,
                        minPrice: 100,
                        subCategoryId: '123e4567-e89b-12d3-a456-426614174000'
                    }
                },
                {
                    summary: 'Update with fixed price',
                    value: {
                        fixedPrice: 150,
                        subCategoryId: '123e4567-e89b-12d3-a456-426614174001'
                    }
                }
            ]
        },
        response: {
            200: {
                description: 'Service updated successfully',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    createdAt: { type: 'string', format: 'date-time' },
                    maxPrice: { type: 'number', minimum: MIN_PRICE, nullable: true },
                    minPrice: { type: 'number', minimum: MIN_PRICE, nullable: true },
                    fixedPrice: { type: 'number', minimum: MIN_PRICE, nullable: true },
                    subCategoryId: { type: 'string', format: 'uuid', nullable: true },
                },
            },
            400: {
                description: 'Bad request due to validation errors',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'The minimum price must be smaller than the maximum price.' },
                    { message: 'The price must be informed as a range OR as a fixed value, it cannot be both.' },
                    { message: 'The full price range must be informed.' },
                ],
            },
            404: {
                description: 'Service or SubCategory not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Service does not exist.' },
                    { message: 'SubCategory does not exist.' },
                ],
            },
        },
    }
    return schema
}
