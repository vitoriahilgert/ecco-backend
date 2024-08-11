export function updateUserDocs() {
  const schema = {
    description: 'Update a user by email',
    summary: 'Update a user by email',
    tags: ['User'],
    params: {
      type: 'object',
      properties: {
        email: { type: 'string' },
      },
    },
    body: {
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
    response: {
      200: {
        description: 'User updated successfully',
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
      },
    },
  }
  return schema
}
