/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ['Geist','Inter','system-ui','sans-serif'] },
    colors: { ink:'#111111', sub:'#666666', accent:'#2563EB', ok:'#16A34A', line:'#E5E7EB' },
    letterSpacing: { tightest:'-0.04em' },
  }},
  plugins: [],
}
