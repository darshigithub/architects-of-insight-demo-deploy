import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import tailwind from '@tailwindcss/vite'

// Replace with your GitLab repo name
const repoName = 'architects-of-insight-demo-deploy'

export default defineConfig({
	base: `/${repoName}/`,
	plugins: [react(), tsconfigPaths(), tailwind()],
	build: {
		outDir: 'dist',
		emptyOutDir: true,
	},
})
