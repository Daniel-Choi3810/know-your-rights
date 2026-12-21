import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { SUPPORTED_LANGS } from "@/lib/content";
import {
  resourcesContentSchema,
  rightsContentSchema,
  situationsContentSchema,
} from "@/lib/contentSchemas";

const contentRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../public/content",
);

function readContentJson(lang: string, fileName: string): unknown {
  const filePath = path.join(contentRoot, lang, fileName);
  const raw: unknown = JSON.parse(readFileSync(filePath, "utf8"));
  return raw;
}

function requireDoorSituation(payload: unknown): Record<string, unknown> {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Expected situations payload object");
  }

  const door = Reflect.get(payload, "door");
  if (!door || typeof door !== "object" || Array.isArray(door)) {
    throw new Error("Expected door situation object");
  }

  return { ...payload, door: { ...door } };
}

describe("content JSON schemas", () => {
  it.each(SUPPORTED_LANGS)(
    "validates %s/situations.json",
    (lang) => {
      const result = situationsContentSchema.safeParse(
        readContentJson(lang, "situations.json"),
      );
      expect(result.success).toBe(true);
    },
  );

  it.each(SUPPORTED_LANGS)("validates %s/rights.json", (lang) => {
    const result = rightsContentSchema.safeParse(
      readContentJson(lang, "rights.json"),
    );
    expect(result.success).toBe(true);
  });

  it.each(SUPPORTED_LANGS)("validates %s/resources.json", (lang) => {
    const result = resourcesContentSchema.safeParse(
      readContentJson(lang, "resources.json"),
    );
    expect(result.success).toBe(true);
  });
});

describe("content JSON schema rejections", () => {
  const validSituations = situationsContentSchema.parse(
    readContentJson("en", "situations.json"),
  );
  const validRights = rightsContentSchema.parse(
    readContentJson("en", "rights.json"),
  );
  const validResources = resourcesContentSchema.parse(
    readContentJson("en", "resources.json"),
  );

  it("rejects an invalid situation context", () => {
    const door = validSituations.door;
    if (!door) {
      throw new Error("Missing English door situation");
    }

    const payload = {
      ...validSituations,
      door: { ...door, context: "spaceship" },
    };

    expect(situationsContentSchema.safeParse(payload).success).toBe(false);
  });

  it("rejects an invalid action.to value", () => {
    const payload = structuredClone(
      readContentJson("en", "situations.json"),
    );
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("Expected situations payload object");
    }

    const door = Reflect.get(payload, "door");
    if (!door || typeof door !== "object" || Array.isArray(door)) {
      throw new Error("Expected door situation object");
    }

    const checklist = Reflect.get(door, "checklist");
    if (!Array.isArray(checklist)) {
      throw new Error("Expected door checklist");
    }

    let mutated = false;
    for (const step of checklist) {
      if (!step || typeof step !== "object") continue;
      const conditionals = Reflect.get(step, "conditionals");
      if (!Array.isArray(conditionals)) continue;
      for (const conditional of conditionals) {
        if (!conditional || typeof conditional !== "object") continue;
        const action = Reflect.get(conditional, "action");
        if (!action || typeof action !== "object") continue;
        Reflect.set(action, "to", "airport");
        mutated = true;
      }
    }

    if (!mutated) {
      throw new Error("Missing English door action fixture");
    }

    expect(situationsContentSchema.safeParse(payload).success).toBe(false);
  });

  it("rejects a situation missing required fields", () => {
    const payload = requireDoorSituation(
      structuredClone(readContentJson("en", "situations.json")),
    );
    const door = payload.door;
    if (!door || typeof door !== "object" || Array.isArray(door)) {
      throw new Error("Expected door situation object");
    }

    Reflect.deleteProperty(door, "title");
    Reflect.deleteProperty(door, "checklist");

    expect(situationsContentSchema.safeParse(payload).success).toBe(false);
  });

  it("rejects rights content missing required fields", () => {
    const payload = {
      coreRights: validRights.coreRights,
      reminders: validRights.reminders,
    };

    expect(rightsContentSchema.safeParse(payload).success).toBe(false);
  });

  it("rejects a resource item missing a name", () => {
    const firstSection = validResources[0];
    const firstItem = firstSection?.items[0];
    if (!firstSection || !firstItem) {
      throw new Error("Missing English resource fixture");
    }

    const payload = [
      {
        id: firstSection.id,
        items: [{ description: firstItem.description }],
      },
    ];

    expect(resourcesContentSchema.safeParse(payload).success).toBe(false);
  });
});
