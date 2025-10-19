const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://test.testowanie-oprogramowania.pl",
    viewportWidth: 1920,
    viewportHeight: 1080,
    video: false,
  },
});