import { describe, expect, it } from "vitest";
import { isPreviewHost } from "@/lib/preview-host";

const id = "0e1b8808-b6c0-4499-8677-e591c34758a0";

describe("testing shortcuts appear only in previews", () => {
  it("treats preview addresses as previews", () => {
    for (const host of [
      "localhost",
      `id-preview--${id}.lovable.app`,
      `id-preview-6--${id}.lovable.app`,
      "preview--omniwork-training.lovable.app",
      `project--${id}-dev.lovable.app`,
      `${id}.lovableproject.com`,
      `live--${id}.acme.lovable.app`,
    ]) {
      expect(isPreviewHost(host), host).toBe(true);
    }
  });

  it("treats the published site and other addresses as public", () => {
    for (const host of [
      "omniwork-training.lovable.app",
      `project--${id}.lovable.app`,
      "training.example.com",
      "id-preview--fake.example.com",
    ]) {
      expect(isPreviewHost(host), host).toBe(false);
    }
  });
});
