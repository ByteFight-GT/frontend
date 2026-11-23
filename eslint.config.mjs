import { globalIgnores } from "eslint/config";
import eslintConfig from "eslint-config-next/core-web-vitals";

const config = [
	...eslintConfig,
	globalIgnores([
		"src/api/model/**",
		"src/api/bytefight.ts",
		"src/gamerenderer/**"
	]),
];

export default config;
