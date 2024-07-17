export function getServiceDayByIdDocs() {
    const schema = {
        description: 'Get a service day by its ID',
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
                description: 'Service day details',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    serviceId: { type: 'string', format: 'uuid' },
                    date: { type: 'string', format: 'date-time' },
                    period: { type: 'string' }
                },
            },
            404: {
                description: 'Service day not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { summary: 'Service day does not exist.', value: { message: 'Service day does not exist.' } },
                ]
            },
        },
    }
    return schema
}
