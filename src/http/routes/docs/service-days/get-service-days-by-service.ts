export function getServiceDaysByServiceDocs() {
    const schema = {
        description: 'Get service days by service ID',
        tags: ['service-day'],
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
                description: 'Service days retrieved successfully',
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        serviceId: { type: 'string', format: 'uuid' },
                        date: { type: 'string', format: 'date-time' },
                        period: { type: 'string' }
                    },
                },
            },
            404: {
                description: 'Service days not found',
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
