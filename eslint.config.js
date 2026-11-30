// Flat ESLint config for Expo React Native (JS only)
module.exports = [
  {
    files: ["**/*.js", "**/*.jsx"],
    languageOptions: {
      // Using default parser (espree)
      parserOptions: {
        requireConfigFile: false,
        babelOptions: { presets: ["module:metro-react-native-babel-preset"] },
        ecmaVersion: 2022,
        sourceType: "module",
      },
    },
    env: { browser: true, node: true, es2021: true, "react-native/react-native": true },
    rules: {
      "no-console": "warn",
      "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
    },
  },
];
