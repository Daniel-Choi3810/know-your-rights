import { describe, expect, it } from "vitest";

import { CANONICAL_SITUATION_IDS } from "./scripts";
import {
  CANONICAL_ROUTE_PATHS,
  ROUTE_SEO,
  SITE_ORIGIN,
  getRouteSeo,
  type CanonicalRoutePath,
  type RouteSeo,
} from "./seo";

const REQUIRED_CANONICAL_ROUTES = [
  "/",
  "/situations",
  "/situations/door",
  "/situations/public",
  "/situations/work",
  "/situations/vehicle",
  "/situations/detained",
  "/situations/help",
  "/rights",
  "/resources",
  "/about",
  "/qr",
] as const satisfies readonly CanonicalRoutePath[];

function expectValidRouteSeo(path: CanonicalRoutePath, seo: RouteSeo): void {
  expect(seo.title.trim().length).toBeGreaterThan(0);
  expect(seo.description.trim().length).toBeGreaterThan(0);
  expect(seo.path).toBe(path);
  expect(seo.image).toBe("/og-card.png");
}

describe("ROUTE_SEO", () => {
  it("uses the production site origin", () => {
    expect(SITE_ORIGIN).toBe("https://knowyourrights.guide");
  });

  it("covers all 12 canonical routes with valid metadata", () => {
    expect(CANONICAL_ROUTE_PATHS).toEqual([...REQUIRED_CANONICAL_ROUTES]);
    expect(Object.keys(ROUTE_SEO)).toHaveLength(REQUIRED_CANONICAL_ROUTES.length);

    for (const path of REQUIRED_CANONICAL_ROUTES) {
      expectValidRouteSeo(path, ROUTE_SEO[path]);
    }
  });

  it("covers every canonical situation id", () => {
    for (const id of CANONICAL_SITUATION_IDS) {
      const path = `/situations/${id}` as const;
      expect(CANONICAL_ROUTE_PATHS).toContain(path);
      expectValidRouteSeo(path, ROUTE_SEO[path]);
    }
  });
});

describe("getRouteSeo", () => {
  it("returns metadata for an exact canonical route", () => {
    expect(getRouteSeo("/situations/door")).toEqual(ROUTE_SEO["/situations/door"]);
    expect(getRouteSeo("/rights")).toEqual(ROUTE_SEO["/rights"]);
    expect(getRouteSeo("/")).toEqual(ROUTE_SEO["/"]);
  });

  it("normalizes a trailing slash before lookup", () => {
    expect(getRouteSeo("/situations/door/")).toEqual(
      ROUTE_SEO["/situations/door"],
    );
    expect(getRouteSeo("/qr/")).toEqual(ROUTE_SEO["/qr"]);
    expect(getRouteSeo("/rights///")).toEqual(ROUTE_SEO["/rights"]);
  });

  it("falls back to the home route for unknown paths", () => {
    expect(getRouteSeo("/not-a-route")).toEqual(ROUTE_SEO["/"]);
    expect(getRouteSeo("/situations/airport")).toEqual(ROUTE_SEO["/"]);
    expect(getRouteSeo("")).toEqual(ROUTE_SEO["/"]);
  });
});
