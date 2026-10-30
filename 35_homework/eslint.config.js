const js = require("@eslint/js");

module.exports = [
  {
    files: ["src/**/*.js"],
    ...js.configs.recommended,
    languageOptions: {
      globals: {
        document: "readonly",
        console: "readonly",
        window: "readonly",
      },
    },
  },
];
