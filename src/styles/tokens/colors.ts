export const colors = {
  accent: '#aa3bff',
  accentDark: '#c084fc',
  accentBg: 'rgba(170, 59, 255, 0.10)',
  accentBorder: 'rgba(170, 59, 255, 0.50)',
  text: '#6b6375',
  textHeading: '#08060d',
  bg: '#fff',
  border: '#e5e4e7',
  codeBg: '#f4f3ec',
} as const;

export type ColorToken = keyof typeof colors;
