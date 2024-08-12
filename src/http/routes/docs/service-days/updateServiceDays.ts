export function updateServiceDaysDocs() {
    const schema = {
        description: 'Update service days for a specific service',
        summary: 'Update service days for a specific service',
        tags: ['ServiceDay'],
        params: {
            type: 'object',
            properties: {
                serviceId: {
                    type: 'string',
                    description: 'Reservation id',
                },
            },
            required: ['serviceId'],
        },
        body: {
            type: 'object',
            properties: {
                id: { type: 'string', format: 'uuid', nullable: true },
                period: { type: 'string', enum: ['MORNING', 'AFTERNOON', 'FULL_DAY'], nullable: true },
                date: { type: 'string', pattern: '^\\d{2}/\\d{2}/\\d{4}$', description: 'Date must be in DD/MM/YYYY format', nullable: true },
            },
        },
        response: {
            201: {
                description: 'Service days updated successfully',
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        date: { type: 'string', format: 'date-time' },
                        period: { type: 'string' },
                        serviceId: { type: 'string', format: 'uuid' },
                    },
                },
            },
            400: {
                description: 'Bad Request',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'The informed date cannot be bigger than 4 days after the service was created.' },
                    { message: 'The informed date must be bigger than the current date.' },
                ]
            },
            404: {
                description: 'Service or service days not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Service does not exist.' },
                    { message: 'No service days found to update.' }
                ]
            },
        },
    }
    return schema;
}
