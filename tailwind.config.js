/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-green': '#10B981',
                'brand-yellow': '#F59E0B',
                'brand-red': '#EF4444',
                'brand-dark': '#0F172A',
                'brand-light': '#F8FAFC',
            }
        },
    },
    plugins: [],
}
