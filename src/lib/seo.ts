import seoCatalogJson from "./seoRoutes.json";

export const CANONICAL_ROUTE_PATHS = [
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
] as const;

export type CanonicalRoutePath = (typeof CANONICAL_ROUTE_PATHS)[number];

export type RouteSeo = {
  readonly title: string;
  readonly description: string;
  readonly path: CanonicalRoutePath;
  readonly image: "/og-card.png";
};

export type SeoCatalog = {
  readonly siteOrigin: "https://knowyourrights.guide";
  readonly defaultImage: "/og-card.png";
  readonly routes: Readonly<Record<CanonicalRoutePath, RouteSeo>>;
};

const EXPECTED_SITE_ORIGIN = "https://knowyourrights.guide";
const EXPECTED_IMAGE_PATH = "/og-card.png";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCanonicalRoutePath(value: string): value is CanonicalRoutePath {
  return CANONICAL_ROUTE_PATHS.some((path) => path === value);
}

function readNonEmptyString(
  record: Record<string, unknown>,
  key: string,
  context: string,
): string {
  const value = record[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${context} field "${key}" must be a non-empty string`);
  }
  return value;
}

function parseRouteSeo(path: CanonicalRoutePath, value: unknown): RouteSeo {
  if (!isRecord(value)) {
    throw new Error(`SEO catalog route "${path}" must be an object`);
  }

  const title = readNonEmptyString(value, "title", `SEO catalog route "${path}"`);
  const description = readNonEmptyString(
    value,
    "description",
    `SEO catalog route "${path}"`,
  );
  const routePath = readNonEmptyString(value, "path", `SEO catalog route "${path}"`);
  const image = readNonEmptyString(value, "image", `SEO catalog route "${path}"`);

  if (routePath !== path) {
    throw new Error(
      `SEO catalog route "${path}" has mismatched path "${routePath}"`,
    );
  }

  if (image !== EXPECTED_IMAGE_PATH) {
    throw new Error(
      `SEO catalog route "${path}" must use image "${EXPECTED_IMAGE_PATH}"`,
    );
  }

  return {
    title,
    description,
    path,
    image: EXPECTED_IMAGE_PATH,
  };
}

export function parseSeoCatalog(value: unknown): SeoCatalog {
  if (!isRecord(value)) {
    throw new Error("SEO catalog must be an object");
  }

  const siteOrigin = readNonEmptyString(value, "siteOrigin", "SEO catalog");
  const defaultImage = readNonEmptyString(value, "defaultImage", "SEO catalog");

  if (siteOrigin !== EXPECTED_SITE_ORIGIN) {
    throw new Error(
      `SEO catalog siteOrigin must be "${EXPECTED_SITE_ORIGIN}"`,
    );
  }

  if (defaultImage !== EXPECTED_IMAGE_PATH) {
    throw new Error(
      `SEO catalog defaultImage must be "${EXPECTED_IMAGE_PATH}"`,
    );
  }

  if (!isRecord(value.routes)) {
    throw new Error("SEO catalog routes must be an object");
  }

  const routeKeys = Object.keys(value.routes);
  if (routeKeys.length !== CANONICAL_ROUTE_PATHS.length) {
    throw new Error("SEO catalog must include every canonical route");
  }

  const routes = {} as Record<CanonicalRoutePath, RouteSeo>;

  for (const path of CANONICAL_ROUTE_PATHS) {
    if (!Object.prototype.hasOwnProperty.call(value.routes, path)) {
      throw new Error(`SEO catalog is missing route "${path}"`);
    }
    routes[path] = parseRouteSeo(path, value.routes[path]);
  }

  for (const key of routeKeys) {
    if (!isCanonicalRoutePath(key)) {
      throw new Error(`SEO catalog has unexpected route "${key}"`);
    }
  }

  return {
    siteOrigin: EXPECTED_SITE_ORIGIN,
    defaultImage: EXPECTED_IMAGE_PATH,
    routes,
  };
}

const seoCatalog = parseSeoCatalog(seoCatalogJson);

export const SITE_ORIGIN = seoCatalog.siteOrigin;
export const ROUTE_SEO = seoCatalog.routes;

export function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim();
  if (trimmed === "" || trimmed === "/") {
    return "/";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, "");
  return withoutTrailingSlash === "" ? "/" : withoutTrailingSlash;
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = normalizePathname(pathname);
  if (isCanonicalRoutePath(normalized)) {
    return ROUTE_SEO[normalized];
  }
  return ROUTE_SEO["/"];
}

export function absoluteUrl(path: string, origin: string = SITE_ORIGIN): string {
  if (path === "/") {
    return `${origin}/`;
  }
  return `${origin}${path}`;
}
