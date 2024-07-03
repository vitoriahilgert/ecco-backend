import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { randomUUID } from 'node:crypto'
import { execSync } from 'node:child_process'

const prisma = new PrismaClient()

function generateUniqueDatabaseURL(schemaId: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error('Please provide a DATABASE_URL environment variable.')
  }

  const url = new URL(process.env.DATABASE_URL)
  url.searchParams.set('schema', schemaId)

  return url.toString()
}

const schemaId = randomUUID()
const databaseURL = generateUniqueDatabaseURL(schemaId)

beforeAll(async () => {
  process.env.DATABASE_URL = databaseURL

  // Conecte-se com o novo schema
  await prisma.$connect()
  
  // Faça a migração do schema
  execSync('npx prisma migrate deploy')
})

afterAll(async () => {
  // Drope o schema após os testes
  await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schemaId}" CASCADE`)
  await prisma.$disconnect()
})

// Certifique-se de fechar as conexões após cada teste
afterEach(async () => {
  await prisma.$disconnect()
})