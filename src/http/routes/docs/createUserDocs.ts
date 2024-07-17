export function userCreateDocs() {
  const schema = {
    description: 'Create a new user',
    tags: ['user'],
    body: {
      type: 'object',
      required: ['fullName', 'email', 'password', 'phoneNumber'],
      properties: {
        fullName: { type: 'string' },
        email: { type: 'string' },
        password: { type: 'string' },
        phoneNumber: { type: 'string' },
      },
    },
    response: {
      201: {
        description: 'User created successfully',
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string' },
        },
      },
    },
  }
  return schema
}
