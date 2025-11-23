module.exports = {
  default: {
    require: [
      "steps/*.ts",
      "hooks/hooks.ts"
    ],
    requireModule: ["ts-node/register"],
    paths: ["features/**/*.feature"],
    format: [
      "progress-bar",
      "html:reports/cucumber-report.html",
      "json:reports/cucumber-report.json"
    ],
    parallel: 2,
    publishQuiet: true
  }
};
