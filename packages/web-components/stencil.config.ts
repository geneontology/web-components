import { Config } from "@stencil/core";
import { sass } from "@stencil/sass";

export const config: Config = {
  namespace: "web-components",
  tsconfig: "./tsconfig.stencil.json",
  plugins: [sass()],
  outputTargets: [
    {
      type: "dist",
      esmLoaderPath: "../loader",
    },
    {
      type: "dist-custom-elements",
      customElementsExportBehavior: "auto-define-custom-elements",
      externalRuntime: false,
      generateTypeDeclarations: true,
    },
    {
      type: "docs-readme",
      dir: "../../website/docs",
      footer: "",
      dependencies: false,
      strict: true,
    },
    {
      type: "www",
      serviceWorker: null, // disable service workers
      copy: [
        { src: "**/*.html" },
        { src: "*.css" },
        // Test fixtures, served at /fixtures for the dev pages (e.g. gocam-viewer/local.html)
        { src: "../test/fixtures", dest: "fixtures" },
      ],
    },
  ],
  extras: {
    enableImportInjection: true,
  },
};
