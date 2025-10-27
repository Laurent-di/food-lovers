import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
	...nextVitals,
	globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
	{
		rules: {
			indent: ["error", "tab"],
			"no-mixed-spaces-and-tabs": ["error"]
		}
	},
]);

export default eslintConfig;
