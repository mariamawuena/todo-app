/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx,vue}",
    ],
    theme: {
      extend: {
        fontFamily: {
          inter: ["var(--font-family-inter)"],
          bricolage: ["var(--font-family-bricolage)"],
        },
      },
    },
}