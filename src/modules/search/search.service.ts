import { opensearch } from '../../config/opensearch.js'
import { env } from '../../config/env.js'

export const searchService = {
    async search(query: string) {
        const response = await opensearch.search({
            index: env.OPENSEARCH_INDEX,
            body: {
                query: {
                multi_match: {
                    query,
                    fields: ['name^2', 'description'],
                },
                },
            },
        })

        return response.body.hits.hits.map((hit: any) => hit._source)
    },
}