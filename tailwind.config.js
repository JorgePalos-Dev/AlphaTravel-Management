/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#E9F7F0",
          100: "#C8EBDC",
          500: "#007F5F",
          700: "#005C44",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
      backgroundImage: {
        "light-rays":
          "radial-gradient(100% 100% at 50% 0%, rgba(255,255,255,0) 0%, rgba(0,127,95,0.1) 100%), url('https://reactbits.dev/images/bg-light-rays.svg')",
      },
    },
  },
  plugins: [],
};
