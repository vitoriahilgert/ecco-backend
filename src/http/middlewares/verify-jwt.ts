import { FastifyReply, FastifyRequest } from 'fastify'

export async function verifyJWT(request: FastifyRequest, reply: FastifyReply) {
  try {
    console.log()
    request.body = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3MjIzMTc5OTQsImV4cCI6MTcyMjQwNDM5NCwic3ViIjoidmloaWxnZXJ0dG9tYXNlbEBnbWFpbC5jb20ifQ.bVqpe1mjwYW1z5HCuatABlnk50_zfMrj3qOnSzVHSAE'
    await request.jwtVerify()
  } catch (error) {
    return reply.status(401).send({ message: 'Unauthorized' })
  }
}
