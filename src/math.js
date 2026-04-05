export function sum(a, b) {
  return a + b
}

export function average(numbers) {
  return sum(...numbers) / numbers.length
}

export function unused() {
  return 'esta função não vai para o bundle final'
}
