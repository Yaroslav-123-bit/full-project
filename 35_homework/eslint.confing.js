const js = require("@eslint/js");

module.exports = [
  {
    files: ["src/**/*.js"],
    ...js.configs.recommended,
  },
];
