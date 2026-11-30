module.exports = {
  parser: "@babel/eslint-parser",
  parserOptions: {
    requireConfigFile: false,
    babelOptions: { presets: ["module:metro-react-native-babel-preset"] },
    ecmaVersion: 2022,
    sourceType: "module",
  },
  env: {
    browser: true,
    node: true,
    es2021: true,
    "react-native/react-native": true,
  },
  extends: ["eslint:recommended"],
  rules: {
    "no-console": "warn",
    "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
    "react-native/no-inline-styles": "warn",
  },
};
