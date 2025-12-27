/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dark: {
                    900: '#0F0F13', // Very dark blue-gray
                    800: '#181820', // Panel bg
                    700: '#23232F', // Border/Hover
                },
                primary: {
                    400: '#818CF8',
                    500: '#6366F1', // Indigo
                    600: '#4F46E5',
                    700: '#4338CA',
                },
                accent: {
                    500: '#F472B6', // Pink
                    400: '#F43F5E', // Rose
                }
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
            },
            animation: {
                'blob': 'blob 7s infinite',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
