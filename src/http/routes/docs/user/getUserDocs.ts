export function getUserDocs() {
  const schema = {
    description: 'Get all users',
    summary: 'Get all users',
    tags: ['User'],
    response: {
      200: {
        description: 'Users found successfully',
        type: 'array',
        items: {
          type: 'object',
          properties: {
            fullname: { type: 'string' },
            email: { type: 'string' },
            phoneNumber: { type: 'string' },
            password: { type: 'string' },
            documentFront: { type: 'string' },
            documentBack: { type: 'string' },
            documentType: { type: 'string' },
            verified: { type: 'boolean' },
          },
        },
      },
    },
  }
  return schema
}
