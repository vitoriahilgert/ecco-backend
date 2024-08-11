export function messageCreateDocs() {
    const schema = {
        description: 'Create a Message',
        summary: 'Create a Message',
        tags: ['Message'],
        body: {
            type: 'object',
            required: ['date', 'message', 'reservationID'],
            properties: {
                date: { type: 'string', format: 'date-time' },
                message: { type: 'string' },
                serviceId: { type: 'string', format: 'uuid' },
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
    return schema;
}
