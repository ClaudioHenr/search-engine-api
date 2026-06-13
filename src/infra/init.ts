import { createProductsIndex } from './indexes/products.index.js'

export async function init() {
    await createProductsIndex()
}
