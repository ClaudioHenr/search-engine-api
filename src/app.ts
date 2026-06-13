import express from 'express'
import { pinoHttp } from 'pino-http'
import { searchRoutes } from './modules/search/search.routes.js'

export function buildApp() {
    const app = express()

    app.use(express.json())
    app.use(pinoHttp())

    app.use('/search', searchRoutes)

    return app
}