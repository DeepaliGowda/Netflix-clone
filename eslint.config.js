// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = defineConfig([
  expoConfig,
  // Runs Prettier as an ESLint rule and turns off ESLint rules that conflict with it.
  prettierRecommended,
  {
    ignores: ['dist/*', 'android/*', 'ios/*'],
  },
]);
