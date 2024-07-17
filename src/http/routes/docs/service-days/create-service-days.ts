export function createServiceDaysDocs() {
    const schema = {
        description: 'Create service days for a specific service',
        tags: ['service'],
        body: {
            type: 'object',
            required: ['serviceId', 'period', 'date'],
            properties: {
                serviceId: {
                    type: 'string',
                    format: 'uuid'
                },
                period: {
                    type: 'string',
                    enum: ['MORNING', 'AFTERNOON', 'FULL_DAY'],  // Assuming these are the possible values for ServiceDayPeriod
                    default: 'FULL_DAY'
                },
                date: {
                    type: 'string',
                    format: 'date',
                    pattern: '^\\d{2}/\\d{2}/\\d{4}$',
                    description: 'Date must be in DD/MM/YYYY format'
                },
            },
        },
        response: {
            201: {
                description: 'Service days created successfully',
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        date: { type: 'string', format: 'date-time' },
                        period: { type: 'string' },
                        serviceId: { type: 'string', format: 'uuid' },
                    },
                },
            },
            400: {
                description: 'Bad Request - The informed date must be bigger than the current date or the informed date cannot be bigger than 4 days after the service was created.',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
            404: {
                description: 'Service not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
            409: {
                description: 'Conflict - The service days have already been informed',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
        },
    }
    return schema
}
