import { expect, describe, it, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import { app } from '../../../app' // Certifique-se de que este caminho está correto
import { faker } from '@faker-js/faker'

describe('Create User Use case', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should create a user', async () => {
    const email = faker.internet.email()
    const profilePicture = faker.image.avatar()
    const phoneNumber = faker.phone.number('###########')
    const password = faker.internet.password()
    const fullName = faker.name.fullName()
    const documentFront = faker.image.imageUrl()
    const documentBack = faker.image.imageUrl() // Use faker.image.imageUrl() instead of faker.word.imageUrl()
    const documentType = 'RG'

    const createUserResponse = await request(app.server).post('/user').send({
      email,
      profilePicture,
      phoneNumber,
      password,
      fullName,
      documentFront,
      documentBack,
      documentType,
      verified: true,
    })

    console.log(createUserResponse.body)

    expect(createUserResponse.status).toBe(201)
  })
})
