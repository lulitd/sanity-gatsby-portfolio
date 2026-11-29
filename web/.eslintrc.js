module.exports = {
  extends: [
    "standard",
    "standard-react",
    "plugin:import/errors",
    "plugin:import/warnings",
    "plugin:react/jsx-runtime",
    "prettier",
  ],
  rules: {
    "react/prop-types": 0,
    "react/jsx-uses-vars": "error",
    "import/no-unresolved": [
      "error",
      {
        ignore: [
          "^\\.\\./assets/(?:hello-keyboard|lower-banner)\\.svg\\?component$",
          "^@reach/router$",
          "^@portabletext/react$",
        ],
      },
    ],
  },
  settings: {
    react: {
      pragma: "React",
      version: "detect",
    },
    "import/resolver": {
      node: {
        preserveSymlinks: false,
      },
    },
  },
};
