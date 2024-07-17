export function deleteServiceDocs() {
    const schema = {
        description: 'Delete an existing service',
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
                    { summary: 'Service does not exist.', value: { message: 'Service does not exist.' } },
                ]
            }
        },
    }
    return schema
}
