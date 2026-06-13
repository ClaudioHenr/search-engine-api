import { buildApp } from './app.js'
import { env } from './config/env.js'
import { init } from './infra/init.js'

const app = buildApp()

if (!env.PORT) {
    console.error('❌ PORT is not defined in environment variables')
    process.exit(1)
}

await init()

app.listen(env.PORT, () => {
    console.log(`Search API running on port ${env.PORT}`)
})