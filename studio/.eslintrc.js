module.exports = {
  extends: ["standard", "standard-react", "prettier"],
  parser: "@babel/eslint-parser",
  parserOptions: {
    requireConfigFile: false,
  },
  rules: {
    "react/prop-types": 0,
  },
  settings: {
    react: {
      pragma: "React",
      version: "detect",
    },
  },
};
