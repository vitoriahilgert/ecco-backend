import { expect, describe, it, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../../../app';  // Ensure this path is correct

describe('Create User Use case', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should create a user', async () => {
    const createUserResponse = await request(app.server)
      .post('/user')
      .send({
        email: 'alicedoe@gmail.com',
        profilePicture: 'https://www.google.com',
        phoneNumber: '149856667222',
        password: '123456',
        fullName: 'Alice Doe',
        documentFront: 'https://www.google.com',
        documentBack: 'https://www.google.com',
        documentType: 'RG',
        verified: true,
      });
      console.log(createUserResponse.body)

    expect(createUserResponse.status).toBe(201);
  });
});