// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config")
const expoConfig = require("eslint-config-expo/flat")
const simpleImportSort = require("eslint-plugin-simple-import-sort")

module.exports = defineConfig([
    expoConfig,
    {
        ignores: ["dist/*"],
    },
    {
        plugins: {
            "simple-import-sort": simpleImportSort,
        },
        rules: {
            "sort-imports": "off",
            "import/order": "off",
            "simple-import-sort/imports": [
                "error",
                {
                    groups: [
                        // Side effect imports.
                        ["^\\u0000"],
                        // Type imports
                        ["^.+\\u0000$"],
                        // Node.js builtins prefixed with `node:`.
                        ["^expo", "^@expo/*", "^react", "^react-native"],
                        // Packages.
                        // Things that start with a letter (or digit or underscore), or `@` followed by a letter.
                        ["^@?\\w"],
                        // Absolute imports and other imports such as Vue-style `@/foo`.
                        // Anything not matched in another group.
                        ["^@/lib", "^"],
                        // Relative imports.
                        // Anything that starts with a dot.
                        ["^\\.\\.(?!/?$)", "^\\.\\./?$"],
                        // Other relative imports. Put same-folder imports and `.` last.
                        ["^\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"],
                    ],
                },
            ],
            // "@typescript-eslint/no-unused-vars": [
            //     "error",
            //     {
            //         args: "all",
            //         argsIgnorePattern: "^_",
            //         caughtErrors: "all",
            //         caughtErrorsIgnorePattern: "^_",
            //         destructuredArrayIgnorePattern: "^_",
            //         varsIgnorePattern: "^_",
            //         ignoreRestSiblings: true,
            //     },
            // ],
        },
    },
])
