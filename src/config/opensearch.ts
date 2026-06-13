import { Client } from '@opensearch-project/opensearch'
import { env } from './env.js'

if (!env.OPENSEARCH_NODE) {
    console.error('❌ OPENSEARCH_NODE is not defined in environment variables')
    throw new Error('OPENSEARCH_NODE is required')
}

export const opensearch = new Client({
    node: env.OPENSEARCH_NODE,
})