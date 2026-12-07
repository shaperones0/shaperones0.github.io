const elProducts = document.getElementById('div-products')
const elEmpty = document.getElementById('empty-products')
const tmpProduct = document.getElementById('tmp-product')

const rubles = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0
})

export const uiLoadCategories = (elSelect, categories) => {
    for (const category of categories) {
        const elOption = document.createElement('option')
        elOption.value = category
        elOption.textContent = category
        elSelect.appendChild(elOption)
    }
}

export const uiUpdate = (products) => {
    elProducts.textContent = ''

    for (const product of products) {
        const elProduct = tmpProduct.content.firstElementChild.cloneNode(true)
        const elName = elProduct.querySelector('.product-name')
        const elCategory = elProduct.querySelector('.product-category')
        const elPrice = elProduct.querySelector('.product-price')

        elName.textContent = product.name
        elCategory.textContent = product.category
        elPrice.textContent = rubles.format(product.price)
        elProducts.appendChild(elProduct)
    }

    elEmpty.textContent = products.length === 0 ? 'Товары не найдены' : ''
}
