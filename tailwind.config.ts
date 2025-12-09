import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
      },
      backgroundColor: {
        black: '#000000',
      },
    },
  },
  plugins: [],
} satisfies Config;
