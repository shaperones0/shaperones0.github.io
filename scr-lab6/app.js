const elForm = document.getElementById('form-comment')
const elName = document.getElementById('text-name')
const elText = document.getElementById('text-comment')
const elError = document.getElementById('form-error')
const elCount = document.getElementById('comment-count')
const elComments = document.getElementById('list-comments')
const tmpComment = document.getElementById('tmp-comment')

const uiUpdateCount = () => {
    elCount.textContent = `Всего комментариев: ${elComments.childElementCount}`
}

const formError = (elField, message) => {
    elField.setAttribute('aria-invalid', 'true')
    elError.textContent = message
    elField.focus()
}

const formErrorClear = () => {
    elError.textContent = ''
    elName.removeAttribute('aria-invalid')
    elText.removeAttribute('aria-invalid')
}

const commentAdd = (event) => {
    event.preventDefault()

    const name = elName.value.trim()
    const text = elText.value.trim()
    const nameLength = Array.from(name).length
    const textLength = Array.from(text).length
    formErrorClear()

    if (nameLength < 2 || nameLength > 30) {
        formError(elName, 'Введите имя длиной от 2 до 30 символов.')
        return
    }

    if (textLength < 1 || textLength > 200) {
        formError(elText, 'Введите комментарий длиной от 1 до 200 символов.')
        return
    }

    const elComment = tmpComment.content.firstElementChild.cloneNode(true)
    const elCommentName = elComment.querySelector('.comment-name')
    const elCommentText = elComment.querySelector('.comment-text')
    const elDelete = elComment.querySelector('.comment-delete')

    elCommentName.textContent = name
    elCommentText.textContent = text
    elDelete.setAttribute('aria-label', `Удалить комментарий автора ${name}`)

    elDelete.addEventListener('click', () => {
        const elNext = elComment.nextElementSibling ?? elComment.previousElementSibling
        elComment.remove()
        uiUpdateCount()

        const elFocus = elNext?.querySelector('.comment-delete') ?? elName
        elFocus.focus()
    })

    elComments.appendChild(elComment)
    uiUpdateCount()
    elForm.reset()
    elName.focus()
}

window.onload = () => {
    elForm.addEventListener('submit', commentAdd)
    elForm.addEventListener('input', formErrorClear)
}
