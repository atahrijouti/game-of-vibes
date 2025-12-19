const width = 20
const height = 15
const timeout = 1000
const neighbors = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
]

const init = () => {
  return Array(width * height)
    .fill(true)
    .map((_) => Math.round(Math.random()))
}

let emulator = init()

const theRealShit = (previous: number[]): number[] => {
  let next = []
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cell = previous[x * y]
      let klout = neighbors.reduce((acc, neighbor) => {
        const nx = neighbor[0] as number
        const ny = (neighbor[1] as number) * width
        return acc + previous[ny * width + nx]!
      }, 0)
      switch (klout) {
        case 0:
        case 1:
        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
          next.push(0)
          break
        case 2:
          next.push(cell)
          break
        case 3:
          next.push(1)
          break
      }
    }
  }
  return next
}

const display = (emulator: number[]) => {
  let s = ""
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let digit = emulator[y * width + x] === 1 ? "*" : " "
      s += digit
    }
    s += "\n"
  }
  return s
}

const loop = setInterval(() => {
  process.stdout.write("\x1b[2J\x1b[H")
  console.info(display(emulator))
  emulator = theRealShit(emulator)
}, timeout)
