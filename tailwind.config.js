/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Urbanist', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#3E63F5',
        accent: '#F5C518',
        secondary: '#050816',
        contrast: '#E6ECFF',
        surface: '#101B37',
        muted: '#18264C',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(16,27,55,0.95), rgba(5,8,22,0.95))',
        'cta-gradient': 'linear-gradient(120deg, #1F2A6B 0%, #3E63F5 50%, #F5C518 100%)',
      },
      boxShadow: {
        glass: '0 20px 60px -20px rgba(13,20,44,0.55)',
        accent: '0 10px 35px -15px rgba(245,197,24,0.45)',
      },
    },
  },
  plugins: [],
}
