import { app } from './app'
import { env } from './env'

app
  .listen({
    port: env.PORT,
  })
  .then(() => {
    console.log('Server is running in port ' + env.PORT)
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
