import { Router } from 'express'
import { searchHandler } from './search.controller.js'

export const searchRoutes = Router()

searchRoutes.get('/', searchHandler)