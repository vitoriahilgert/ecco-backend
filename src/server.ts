import { app } from './app'
import { env } from './env'

const port = env.PORT || 8000; // Use a porta definida no ambiente ou 8000 como padrão

app
  .listen({
    port: port,
  })
  .then(() => {
    console.log(`Server is running on port ${port}`)
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
