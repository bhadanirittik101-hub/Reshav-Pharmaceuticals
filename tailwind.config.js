/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0A3D62',
                    light: '#15567E',
                    dark: '#052942',
                },
                accent: {
                    DEFAULT: '#1ABC9C',
                    light: '#20D4B0',
                    dark: '#148F77',
                },
                medical: {
                    bg: '#F8FAFC',
                    text: '#1E293B',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Poppins', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
