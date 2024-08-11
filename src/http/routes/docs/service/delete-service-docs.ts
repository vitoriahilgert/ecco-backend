export function deleteServiceDocs() {
    const schema = {
        description: 'Delete an existing service',
        summary: 'Delete an existing service by id',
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
            204: {
                description: 'Service deleted successfully',
                type: 'object'
            },
            404: {
                description: 'Service not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Service does not exist.' },
                ]
            }
        },
    }
    return schema
}
