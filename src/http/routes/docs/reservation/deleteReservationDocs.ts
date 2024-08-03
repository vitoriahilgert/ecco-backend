export function deleteDocs() {
    return {
        description: 'Delete a reservation by id',
        tags: ['Reservation'],
        summary: 'Delete a reservation by id',
        params: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    description: 'Reservation id',
                },
            },
            required: ['id'],
        },
        response: {
            200: {
                description: 'Successful response',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
            404: {
                description: 'Reservation not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
        },
    };
}
