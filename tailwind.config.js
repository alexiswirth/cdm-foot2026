export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          950: '#060d14',
          900: '#0f1923',
          800: '#16242f',
          700: '#1d2f3d',
          600: '#243a4b',
        },
        accent: {
          DEFAULT: '#00c853',
          dark: '#00a846',
          light: '#33d46e',
        },
        gold: '#f59e0b',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 4px 24px rgba(0,0,0,0.4)',
        glow: '0 0 20px rgba(0,200,83,0.25)',
      },
    },
  },
  plugins: [],
}
