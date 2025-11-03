/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      height: {
        '70': '17.5rem',
        '90': '22.5rem',
        '140': '35rem',
        '150': '37.5rem',
        '160': '40rem',
      },
      width: {
        '9/20': '45%',
        '23/100': '23%',
        '24/100': '24%',
        '30': '7.5rem',
      },
      spacing: {
        '1/10': '10%',
        '2/8': '25%',
        '3/8': '37.5%',
      },
      inset: {
        '1/10': '10%',
        '2/8': '25%',
        '3/8': '37.5%',
      }
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
    base: true,
    styled: true,
    utils: true,
  },
}
