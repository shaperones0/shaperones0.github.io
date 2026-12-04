const elForm = document.getElementById('form-book')
const elTitle = document.getElementById('text-title')
const elBooks = document.getElementById('list-books')
const elFilters = document.getElementById('book-filters').querySelectorAll('button')
const elEmpty = document.getElementById('empty-list')
const elError = document.getElementById('input-error')
const elWarnings = document.getElementById('storage-warnings')
const tmpBook = document.getElementById('tmp-book')

const keyBooks = 'reading-list'
const keyFilter = 'reading-filter'
const keyDraft = 'reading-draft'

const emptyMessages = {
    'all': 'В списке пока нет книг.',
    'to-read': 'Нет книг к прочтению.',
    'read': 'Нет прочитанных книг.'
}

let books = []
let filter = 'all'
const warnings = new Set()

const storageWarning = (message) => {
    warnings.add(message)
    elWarnings.textContent = [...warnings].join('\n')
}

const booksValid = (savedBooks) => {
    if (!Array.isArray(savedBooks)) return false

    const ids = new Set()
    for (const book of savedBooks) {
        if (!book || !Number.isSafeInteger(book.id) || book.id <= 0 || ids.has(book.id)) return false
        if (typeof book.title !== 'string' || book.title.trim() === '' || typeof book.read !== 'boolean') return false
        ids.add(book.id)
    }

    return true
}

const storageLoad = () => {
    try {
        const savedBooks = localStorage.getItem(keyBooks)
        if (savedBooks !== null) {
            const parsedBooks = JSON.parse(savedBooks)
            if (!booksValid(parsedBooks)) throw new Error('Некорректный список')
            books = parsedBooks
        }
    } catch {
        storageWarning('Не удалось загрузить сохранённый список. Открыт пустой список.')
    }

    try {
        const savedFilter = localStorage.getItem(keyFilter)
        if (savedFilter !== null && Object.hasOwn(emptyMessages, savedFilter)) {
            filter = savedFilter
        }
    } catch {
        storageWarning('Не удалось восстановить фильтр. Выбран режим «Все».')
    }

    try {
        elTitle.value = sessionStorage.getItem(keyDraft) ?? ''
    } catch {
        storageWarning('Не удалось восстановить черновик.')
    }
}

const booksSave = () => {
    try {
        localStorage.setItem(keyBooks, JSON.stringify(books))
    } catch {
        storageWarning('Не удалось сохранить список. Изменения хранятся в памяти до перезагрузки страницы.')
    }
}

const uiUpdate = () => {
    for (const elFilter of elFilters) {
        const active = elFilter.value === filter
        elFilter.classList.toggle('active', active)
    }

    elBooks.textContent = ''

    for (const book of books) {
        if (filter === 'to-read' && book.read) continue
        if (filter === 'read' && !book.read) continue

        const elBook = tmpBook.content.firstElementChild.cloneNode(true)
        const elBookTitle = elBook.querySelector('.book-title')
        const elRead = elBook.querySelector('.book-read')
        const elDelete = elBook.querySelector('.book-delete')

        elBookTitle.textContent = book.title
        elRead.checked = book.read

        elRead.addEventListener('change', () => {
            book.read = elRead.checked
            booksSave()
            uiUpdate()
        })

        elDelete.addEventListener('click', () => {
            books.splice(books.indexOf(book), 1)
            booksSave()
            uiUpdate()
        })

        elBooks.appendChild(elBook)
    }

    elEmpty.textContent = elBooks.firstElementChild ? '' : emptyMessages[filter]
}

const bookAdd = (event) => {
    event.preventDefault()
    const title = elTitle.value.trim()
    if (title === '') {
        elError.textContent = 'Введите название книги.'
        elTitle.focus()
        return
    }

    let id = Date.now()
    while (books.some((book) => book.id === id)) id++

    books.push({
        id: id,
        title: title,
        read: false
    })
    booksSave()

    elTitle.value = ''
    elError.textContent = ''
    try {
        sessionStorage.removeItem(keyDraft)
    } catch {
        storageWarning('Не удалось удалить черновик из хранилища.')
    }

    uiUpdate()
    elTitle.focus()
}

window.onload = () => {
    storageLoad()

    elForm.addEventListener('submit', bookAdd)
    elTitle.addEventListener('input', () => {
        elError.textContent = ''

        try {
            sessionStorage.setItem(keyDraft, elTitle.value)
        } catch {
            storageWarning('Не удалось сохранить черновик.')
        }
    })

    for (const elFilter of elFilters) {
        elFilter.addEventListener('click', () => {
            filter = elFilter.value
            try {
                localStorage.setItem(keyFilter, filter)
            } catch {
                storageWarning('Не удалось сохранить выбранный фильтр.')
            }
            uiUpdate()
        })
    }

    uiUpdate()
}
