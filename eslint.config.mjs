/** @type {import("eslint").Linter.Config} */
const eslintConfig = {
	extends: ["next/core-web-vitals", "next/typescript"],
	rules: {
		"prefer-const": "off",
	},
};

export default eslintConfig;
