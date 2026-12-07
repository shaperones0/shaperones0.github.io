import { products } from './data.js'
import { uiLoadCategories, uiUpdate } from './ui.js'

const elSearch = document.getElementById('text-search')
const elCategory = document.getElementById('select-category')
const elSort = document.getElementById('select-sort')

const catalogUpdate = () => {
    const search = elSearch.value.trim().toLowerCase()
    const category = elCategory.value
    const direction = elSort.value === 'desc' ? -1 : 1

    const matchedProducts = products.filter((product) => {
        const matchesName = product.name.toLowerCase().includes(search)
        const matchesCategory = category === '' || product.category === category
        return matchesName && matchesCategory
    })

    matchedProducts.sort((first, second) => direction * (first.price - second.price))
    uiUpdate(matchedProducts)
}

window.onload = () => {
    const categories = new Set(products.map((product) => product.category))
    uiLoadCategories(elCategory, categories)

    elSearch.addEventListener('input', catalogUpdate)
    elCategory.addEventListener('change', catalogUpdate)
    elSort.addEventListener('change', catalogUpdate)

    catalogUpdate()
}
