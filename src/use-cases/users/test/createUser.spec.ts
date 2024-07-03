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
        email: 'johndoe@gmail.com',
        profilePicture: 'https://www.google.com',
        phoneNumber: '149966667222',
        password: '123456',
        fullName: 'John Doe',
        documentFront: 'https://www.google.com',
        documentBack: 'https://www.google.com',
        documentType: 'RG',
        verified: true,
      });

    expect(createUserResponse.status).toBe(200);
  }, 10000); // Increase timeout to 10 seconds
});


        // const userRepository = new PrismaUsersRepository();
        // const createUserUseCase = new CreateUserUseCase(userRepository);
        // const user = await createUserUseCase.execute({
        //     email: 'johndoe@gmail.com',
        //     profilePicture: 'https://www.google.com',
        //     phoneNumber: '149966667222',
        //     password: '123456',
        //     fullName: 'John Doe',
        //     documentFront: 'https://www.google.com',
        //     documentBack: 'https://www.google.com',
        //     documentType: 'RG',
        //     verified : true,    
        // })
        // const isPasswordCorrectlyHashed = await compare('123456', user.password)
        // expect(isPasswordCorrectlyHashed).toBe(true)