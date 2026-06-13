import { opensearch } from '../../config/opensearch.js'
import { env } from '../../config/env.js'

export async function createProductsIndex() {
    const indexName = env.OPENSEARCH_INDEX

    const exists = await opensearch.indices.exists({
        index: indexName,
    })

    if (exists.body) {
        console.log(`Index ${indexName} already exists`)
        return
    }

    await opensearch.indices.create({
        index: indexName,
        body: {
            settings: {
                analysis: {
                    analyzer: {
                        autocomplete_analyzer: {
                            type: 'custom',
                            tokenizer: 'autocomplete_tokenizer',
                            filter: ['lowercase'],
                        },
                    },
                    tokenizer: {
                        autocomplete_tokenizer: {
                            type: 'edge_ngram',
                            min_gram: 2,
                            max_gram: 20,
                            token_chars: ['letter', 'digit'],
                        },
                    },
                },
            },

            mappings: {
                properties: {
                    id: { type: 'keyword' },

                    name: {
                        type: 'text',
                        analyzer: 'autocomplete_analyzer',
                        search_analyzer: 'standard',
                    },

                    description: {
                        type: 'text',
                        analyzer: 'standard',
                    },

                    category: {
                        type: 'keyword',
                    },

                    price: {
                        type: 'float',
                    },

                    created_at: {
                        type: 'date',
                    },
                },
            },
        },
    })

    console.log(`Index ${indexName} created successfully`)
}