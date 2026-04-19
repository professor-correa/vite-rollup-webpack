export function sum(a, b) {
  return a + b
}

export function average(numbers) {
  return numbers.reduce(sum, 0) / numbers.length
}

export function unused() {
  return 'esta função não vai para o bundle final'
}
