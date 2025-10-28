import stylistic from '@stylistic/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintPluginSimpleImportSort from 'eslint-plugin-simple-import-sort'

const eslintConfig = defineConfig([
	...nextVitals,
	globalIgnores([
		'.next/**',
		'out/**',
		'build/**',
		'next-env.d.ts',
		'prettier.config.js',
	]),
	{
		rules: {
			// '@stylistic/max-len': ['error', { code: 80, tabWidth: 2 }],
			indent: ['error', 'tab'],
			'no-mixed-spaces-and-tabs': ['error'],
			'simple-import-sort/imports': [
				'error',
				{
					groups: [
						['^react', '^@?\\w'],
						['^next/*'],
						['^src'],
						['routes(/.*|$)'],
						['pages(/.*|$)'],
						['components(/.*|$)'],
						['^@msm-selfservice-subportals/common/constants'],
						['^@msm-selfservice-subportals/common/components'],
						['^@msm-selfservice-subportals/common/services'],
						['^@msm-selfservice-subportals/common/types'],
						['services'],
						['hooks'],
						['context'],
						['constants'],
						['^\\u0000'],
						['^\\.\\.(?!/?$)', '^\\.\\./?$'],
						['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
						['^.+\\.s?css$'],
					],
				},
			],
			'simple-import-sort/exports': 'error',
			'prettier/prettier': 'error',
		},
		plugins: {
			'@stylistic': stylistic,
			'simple-import-sort': eslintPluginSimpleImportSort,
			prettier: eslintPluginPrettier,
		},
	},
])

export default eslintConfig
