import { app } from './app'
import { env } from './env'

app
  .listen({
    port: env.PORT,
  })
  .then(() => {
    console.log('Server is running in port 8000')
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
