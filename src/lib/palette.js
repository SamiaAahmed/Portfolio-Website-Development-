export const PALETTE = [
  ['#0b1d3a', '#ff9a3c'],
  ['#14110c', '#d4a84b'],
  ['#0a5a8c', '#4cc3a6'],
  ['#1d1f2b', '#6a5cff'],
  ['#2c7a4b', '#f4e9c8'],
];

export const coverColors = (i) => PALETTE[((i % PALETTE.length) + PALETTE.length) % PALETTE.length];