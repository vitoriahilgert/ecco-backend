import { app } from "./app";
import { env } from "./routes";

app.listen({
    port: env.PORT,
}).then(()=>{
    console.log('Server is running')
}).catch((err)=>{
    console.error(err)
    process.exit(1)
})