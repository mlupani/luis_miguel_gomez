/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: 'rgb(120 113 255)',
					dark: 'rgb(100 95 230)',
				},
				secondary: 'rgb(155 130 255)',
				accent: 'rgb(250 204 21)',
			},
		},
	},
	plugins: [],
};

