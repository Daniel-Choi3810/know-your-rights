import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_INDEX_PATH = path.join(ROOT_DIR, "dist", "index.html");
const SEO_CATALOG_PATH = path.join(ROOT_DIR, "src", "lib", "seoRoutes.json");
const HOME_PATH = "/";
const EXPECTED_SITE_ORIGIN = "https://knowyourrights.guide";
const EXPECTED_IMAGE_PATH = "/og-card.png";

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * @param {string} value
 * @returns {string}
 */
function escapeHtmlAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * @param {string} value
 * @returns {string}
 */
function escapeHtmlText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * @param {Record<string, unknown>} record
 * @param {string} key
 * @param {string} context
 * @returns {string}
 */
function readNonEmptyString(record, key, context) {
  const value = record[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${context} field "${key}" must be a non-empty string`);
  }
  return value;
}

/**
 * @param {string} routePath
 * @param {string} origin
 * @returns {string}
 */
function absoluteUrl(routePath, origin) {
  return routePath === HOME_PATH ? `${origin}/` : `${origin}${routePath}`;
}

/**
 * @param {unknown} value
 * @returns {{
 *   siteOrigin: string,
 *   routes: Record<string, { title: string, description: string, path: string, image: string }>
 * }}
 */
function parseSeoCatalog(value) {
  if (!isRecord(value)) {
    throw new Error("SEO catalog must be an object");
  }

  const siteOrigin = readNonEmptyString(value, "siteOrigin", "SEO catalog");
  const defaultImage = readNonEmptyString(value, "defaultImage", "SEO catalog");

  if (siteOrigin !== EXPECTED_SITE_ORIGIN) {
    throw new Error(`SEO catalog siteOrigin must be "${EXPECTED_SITE_ORIGIN}"`);
  }

  if (defaultImage !== EXPECTED_IMAGE_PATH) {
    throw new Error(`SEO catalog defaultImage must be "${EXPECTED_IMAGE_PATH}"`);
  }

  if (!isRecord(value.routes)) {
    throw new Error("SEO catalog routes must be an object");
  }

  /** @type {Record<string, { title: string, description: string, path: string, image: string }>} */
  const routes = {};

  for (const [routePath, routeValue] of Object.entries(value.routes)) {
    if (!isRecord(routeValue)) {
      throw new Error(`SEO catalog route "${routePath}" must be an object`);
    }

    const title = readNonEmptyString(
      routeValue,
      "title",
      `SEO catalog route "${routePath}"`,
    );
    const description = readNonEmptyString(
      routeValue,
      "description",
      `SEO catalog route "${routePath}"`,
    );
    const pathValue = readNonEmptyString(
      routeValue,
      "path",
      `SEO catalog route "${routePath}"`,
    );
    const image = readNonEmptyString(
      routeValue,
      "image",
      `SEO catalog route "${routePath}"`,
    );

    if (pathValue !== routePath) {
      throw new Error(
        `SEO catalog route "${routePath}" has mismatched path "${pathValue}"`,
      );
    }

    if (image !== EXPECTED_IMAGE_PATH) {
      throw new Error(
        `SEO catalog route "${routePath}" must use image "${EXPECTED_IMAGE_PATH}"`,
      );
    }

    routes[routePath] = {
      title,
      description,
      path: pathValue,
      image,
    };
  }

  if (!routes[HOME_PATH]) {
    throw new Error('SEO catalog is missing route "/"');
  }

  return { siteOrigin, routes };
}

/**
 * @param {string} html
 * @param {RegExp} pattern
 * @param {string} replacement
 * @param {string} label
 * @returns {string}
 */
function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`dist/index.html is missing ${label}`);
  }
  pattern.lastIndex = 0;
  return html.replace(pattern, replacement);
}

/**
 * @param {string} html
 * @param {{ title: string, description: string, path: string, image: string }} seo
 * @param {string} origin
 * @returns {string}
 */
function applyRouteMeta(html, seo, origin) {
  const canonicalUrl = absoluteUrl(seo.path, origin);
  const imageUrl = `${origin}${seo.image}`;
  const title = escapeHtmlText(seo.title);
  const description = escapeHtmlAttribute(seo.description);
  const escapedCanonical = escapeHtmlAttribute(canonicalUrl);
  const escapedImage = escapeHtmlAttribute(imageUrl);
  const escapedTitleAttr = escapeHtmlAttribute(seo.title);

  let nextHtml = html;
  nextHtml = replaceRequired(
    nextHtml,
    /<title>[\s\S]*?<\/title>/,
    `<title>${title}</title>`,
    "<title>",
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}" />`,
    'meta[name="description"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapedCanonical}" />`,
    'link[rel="canonical"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapedTitleAttr}" />`,
    'meta[property="og:title"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}" />`,
    'meta[property="og:description"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapedCanonical}" />`,
    'meta[property="og:url"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapedImage}" />`,
    'meta[property="og:image"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapedTitleAttr}" />`,
    'meta[name="twitter:title"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${description}" />`,
    'meta[name="twitter:description"]',
  );
  nextHtml = replaceRequired(
    nextHtml,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapedImage}" />`,
    'meta[name="twitter:image"]',
  );

  return nextHtml;
}

async function prerenderRouteMeta() {
  const [indexHtml, catalogRaw] = await Promise.all([
    readFile(DIST_INDEX_PATH, "utf8"),
    readFile(SEO_CATALOG_PATH, "utf8"),
  ]);

  const catalog = parseSeoCatalog(JSON.parse(catalogRaw));
  const routeEntries = Object.values(catalog.routes).filter(
    (route) => route.path !== HOME_PATH,
  );

  if (routeEntries.length !== 11) {
    throw new Error(
      `Expected 11 non-root canonical routes, found ${routeEntries.length}`,
    );
  }

  for (const route of routeEntries) {
    const outputDir = path.join(ROOT_DIR, "dist", route.path.slice(1));
    const outputPath = path.join(outputDir, "index.html");
    const html = applyRouteMeta(indexHtml, route, catalog.siteOrigin);

    await mkdir(outputDir, { recursive: true });
    await writeFile(outputPath, html, "utf8");
  }
}

await prerenderRouteMeta();
