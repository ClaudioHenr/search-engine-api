import dotenv from 'dotenv'

dotenv.config()

export const env = {
    PORT: Number(process.env.PORT || 3000),
    OPENSEARCH_NODE: process.env.OPENSEARCH_NODE!,
    OPENSEARCH_INDEX: process.env.OPENSEARCH_INDEX || 'products',
}