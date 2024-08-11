export function getMessagesByReservationDocs() {
    const schema = {
        description: 'Get all messages from a reservation by its ID',
        summary: 'Get all messages from a reservation by the reservation id',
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
            200: {
                description: 'A list of messages',
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        message: { type: 'string' },
                        date: { type: 'string', format: 'date-time' }
                    },
                },
            },
            404: {
                description: 'Reservation not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Reservation does not exist.' },
                ]
            },
        },
    }
    return schema
}
