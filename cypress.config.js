const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // ✅ Força abertura em resolução Full HD
      on("before:browser:launch", (browser = {}, launchOptions) => {
        if (browser.name === "chrome" && browser.isHeadless) {
          launchOptions.args.push("--window-size=1920,1080");
          launchOptions.args.push("--force-device-scale-factor=1");
        } else if (browser.name === "chrome") {
          launchOptions.args.push("--start-maximized");
        } else if (browser.name === "electron") {
          launchOptions.preferences.width = 1920;
          launchOptions.preferences.height = 1080;
        }
        return launchOptions;
      });
    },

    // ✅ Define também viewport padrão (modo não-headless)
    viewportWidth: 1920,
    viewportHeight: 1080,
    baseUrl: "https://exemplo.com.br", // ajuste se quiser
  },
});
