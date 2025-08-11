module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        re: { DEFAULT: '#B31B1B', 50: '#FDEDEE', 100: '#F9D6D6', 300: '#D96F6F', 700: '#8A1414' },
        bronze: '#B08B4F',
        cream: '#F6EFE7',
        reText: '#222222',
        reBrown: '#563A2B'
      },
      fontFamily: { serifDisplay: ['Merriweather', 'serif'], ui: ['Inter', 'sans-serif'] }
    }
  },
  plugins: []
}