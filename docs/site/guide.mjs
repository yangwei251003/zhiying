import { paths } from './routes.mjs'

const root = document.querySelector('#walk')
const find = id => root.querySelector('#' + id)
const buttons = [...document.querySelectorAll('[data-index]')]
let branch = 0
let cursor = 0
function render() {
  const rows = paths[branch]
  const [path, title, material, note] = rows[cursor]
  find('chapter').textContent = window.projectFeatures[branch][0] + '   /   ' + (cursor + 1) + ' of ' + rows.length
  find('step').textContent = title
  find('material').textContent = material
  find('note').textContent = note
  find('source').textContent = '/' + path + ' ↗'
  find('source').href = 'https://github.com/yangwei251003/zhiying/blob/main/src/app/' + path.split('/').map(encodeURIComponent).join('/') + '/page.tsx'
  find('prev').disabled = !cursor
  find('next').textContent = cursor === rows.length - 1 ? '从头再看' : '下一步 →'
  find('progress').value = cursor + 1
  find('progress').max = rows.length
}
buttons.forEach((button, index) => button.addEventListener('click', () => {
  branch = index
  cursor = 0
  render()
}))
find('prev').onclick = () => { if (cursor) cursor--; render() }
find('next').onclick = () => { cursor = (cursor + 1) % paths[branch].length; render() }
render()
