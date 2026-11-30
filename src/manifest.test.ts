import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { expect, it } from "vitest";
import manifest from "../everyapp.config";

// Use the pinned CLI's actual strict parser, including feature IDs. Type
// checking defineEveryApp alone does not validate this deployment contract.
const cliRequire = createRequire(
  createRequire(import.meta.url).resolve("everyapp/package.json"),
);
const { validateManifestStrict } = await import(
  pathToFileURL(cliRequire.resolve("@every-app/perimeter/manifest")).href
);

it("accepts the application manifest with the pinned deploy validator", () => {
  expect(
    validateManifestStrict(manifest, { unknownCapabilities: "accept" }),
  ).toMatchObject({
    id: "newsletter-studio",
    features: {
      "signup-integration": {
        settings: [
          { name: "SIGNUP_NEWSLETTER_ID" },
          { name: "SIGNUP_PUBLIC_ORIGIN" },
        ],
      },
    },
  });
});
