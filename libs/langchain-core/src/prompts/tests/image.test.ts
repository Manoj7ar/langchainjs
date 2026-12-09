import { expect, test } from "vitest";
import { ImagePromptTemplate } from "../image.js";

test("ImagePromptTemplate formats with partial variables", async () => {
  const prompt = new ImagePromptTemplate({
    template: { url: "{image_url}", detail: "{detail}" },
    inputVariables: ["image_url", "detail"],
  });
  const partialPrompt = await prompt.partial({ detail: "high" });

  expect(partialPrompt.inputVariables).toEqual(["image_url"]);
  expect(
    await partialPrompt.format({ image_url: "https://example.com/a.png" })
  ).toEqual({ url: "https://example.com/a.png", detail: "high" });
});

test("ImagePromptTemplate formats with partial variables set in the constructor", async () => {
  const prompt = new ImagePromptTemplate({
    template: { url: "{image_url}" },
    inputVariables: [],
    partialVariables: { image_url: async () => "https://example.com/b.png" },
  });

  const value = await prompt.invoke({});
  expect(value.imageUrl).toEqual({ url: "https://example.com/b.png" });
});
