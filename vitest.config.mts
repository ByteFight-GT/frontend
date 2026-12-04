import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
	// tsconfig says "preserve" for Next, so tell Vite how to compile JSX
	esbuild: { jsx: "automatic" },
	resolve: {
		alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
	},
	// styles aren't under test; this also stops Vite loading the Next PostCSS config
	css: { postcss: {} },
	test: {
		environment: "jsdom",
		include: ["src/**/*.test.{ts,tsx}"],
		setupFiles: ["./vitest.setup.ts"],
		restoreMocks: true,
	},
});
