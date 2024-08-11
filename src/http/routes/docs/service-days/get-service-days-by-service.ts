export function getServiceDaysByServiceDocs() {
    const schema = {
        description: 'Get service days by service ID',
        summary: 'Get service days by service id',
        tags: ['ServiceDay'],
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
                    { message: 'Service does not exist.' },
                ]
            },
        },
    }
    return schema
}
