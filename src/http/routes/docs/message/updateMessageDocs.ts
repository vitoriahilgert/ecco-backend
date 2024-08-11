export function updateMessageDocs() {
    const schema = {
        description: 'Update a message by its ID',
        summary: 'Update a message by id',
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
        body: {
            type: 'object',
            required: ['message'],
            properties: {
                message: { type: 'string' },
            }
        },
        response: {
            200: {
                description: 'Message details',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    message: { type: 'string' },
                    date: { type: 'string', format: 'date-time' }
                },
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
            },
        },
    }
    return schema
}
