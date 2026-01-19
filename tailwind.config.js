/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fedai-dark': '#0f0f13',
        'fedai-sidebar': '#1e1e24',
        'fedai-accent': '#ff4d4d', // Fire red
      },
      backgroundImage: {
        'demon-fire': "url('https://i.imgur.com/PLACEHOLDER.jpg')", // Placeholder, will replace with local asset logic or user provided url if I had one. 
        // Since user provided image in chat, I cannot directly access it unless I download it or use a placeholder.
        // I will use a dark gradient for now and assume the user will replace the asset.
      }
    },
  },
  plugins: [],
}
