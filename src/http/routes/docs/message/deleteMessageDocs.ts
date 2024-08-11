export function deleteMessageDocs() {
    const schema = {
        description: 'Delete an existing message',
        summary: 'Delete an existing message',
        tags: ['Message'],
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
                description: 'Message deleted successfully',
                type: 'object'
            },
            404: {
                description: 'Message not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Message does not exist.' },
                ]
            }
        },
    }
    return schema
}
