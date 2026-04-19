import { average } from './math.js'

const grades = [8, 7.5, 9, 10]

document.querySelector('#result').textContent = `Média: ${average(grades)}`
