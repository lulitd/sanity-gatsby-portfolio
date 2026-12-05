import sanityConfig from "@sanity/eslint-config-studio";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default [
  ...sanityConfig,
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: 2021,
      globals: {
        ...globals.node,
        document: "readonly",
        navigator: "readonly",
        window: "readonly",
      },
    },
  },
  prettier,
];
