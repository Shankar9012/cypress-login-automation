const { defineConfig } = require("cypress");
require("dotenv").config();
const merge = require("mochawesome-merge");
const generate = require("mochawesome-report-generator");

module.exports = defineConfig({
  defaultBrowser: "chrome",
  e2e: {
    baseUrl: process.env.BASE_URL,
    viewportWidth: 1920,
    viewportHeight: 1080,
    reporter: "mochawesome",
    screenshotOnRunFailure: true,
    video: true,
    videosFolder: "cypress/report/video",
    screenshotsFolder: "cypress/report/screenshots",
    watchForFileChanges: false,
    failOnStatusCode: false,
    defaultCommandTimeout: 10000,
    responseTimeout: 3000,
    requestTimeout: 3000,
    retries: {
      openMode: 0,
      runMode: 1,
    },
    reporterOptions: {
      reportDir: "cypress/report",
      overwrite: false,
      html: true,
      json: false,
    },
  },
    env: {
    USERNAME: process.env.USERNAME,
    PASSWORD: process.env.PASSWORD,
  },
});
