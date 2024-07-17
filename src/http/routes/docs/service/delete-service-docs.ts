export function deleteServiceDocs() {
    const schema = {
        description: 'Delete an existing service',
        tags: ['user'],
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
                description: 'Service deleted successfully',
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
                description: 'Conflict - Unable to delete service',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
        },
    }
    return schema
}
