/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#F8BB71',
        'on-primary': '#472A00',
        'primary-container': '#D49B54',
        'on-primary-container': '#563400',
        'secondary': '#E2C19D',
        'on-secondary': '#412C13',
        'secondary-container': '#594227',
        'on-secondary-container': '#CFB08D',
        'tertiary': '#95CDF7',
        'on-tertiary': '#00344E',
        'cream': '#FDFBF7',
        'cream-light': '#FFFDF9',
        'cream-card': '#F9F5EC',
        'warm-border': '#E8DEC8',
        'dark-espresso': '#17130E',
        'charcoal': '#241F19',
        'roasted': '#352F2A',
        'muted-brown': '#6E6153'
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"Raleway"', 'system-ui', 'sans-serif'],
        'mono': ['"Source Code Pro"', 'monospace']
      },
      borderRadius: {
        'none': '0px',
        'DEFAULT': '2px',
        'sm': '1px',
        'md': '2px',
        'lg': '4px',
        'xl': '6px',
        'full': '9999px'
      }
    },
  },
  plugins: [],
}
