import { defineConfig } from "cypress";

const basicConfigs = {
  baseUrl: "https://automationexercise.com/",
  defaultCommandTimeout: 4000,
  pageLoadTimeout: 60000,
  requestTimeout: 5000,
  responseTimeout: 30000,
  screenshotsFolder: "cypress/screenshots",
  specsPattern: "cypress/e2e/**/*.cy.ts",
  fixturesFolder: "cypress/fixtures",
  supportFile: "cypress/support/e2e.ts",
  videos: true,
  videosFolder: "cypress/videos",
  screenshotOnRunFailure: true,
  trashAssetsBeforeRuns: true,
  defaultBrowser: null,
  viewportHeight: 660,
  viewportWidth: 1000,
  experimentalSessionAndOrigin: true,
  retries: {
    runMode: 2,
    openMode: 0
  },
  //I don't want to run the tests automatically when making any changes
  watchForFileChanges: false,
};

export default defineConfig({
  e2e: {
    ...basicConfigs,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
