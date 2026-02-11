
const inputBox = document.getElementById('inputBox')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('list')
const counter = document.getElementById('counter')

addBtn.addEventListener('click', addTodo)

inputBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodo()
  }
})

function updateCounter() {
  counter.innerText = `Total Tasks: ${list.children.length}`
}

function addTodo() {
  const value = inputBox.value.trim()

  if (value === '') {
    alert('Please enter a task')
    return
  }

  const item = document.createElement('div')
  item.className = 'eachList'

  const text = document.createElement('p')
  text.innerText = value

  const deleteBtn = document.createElement('button')
  deleteBtn.innerText = '✖'

  deleteBtn.addEventListener('click', () => {
    item.remove()
    updateCounter()
  })

  item.appendChild(text)
  item.appendChild(deleteBtn)
  list.appendChild(item)

  inputBox.value = ''
  updateCounter()
}
