import type { Request, Response } from 'express'
import { searchService } from './search.service.js'

export async function searchHandler(req: Request, res: Response) {
    const q = String(req.query.q || '')

    const result = await searchService.search(q)

    res.json(result)
}