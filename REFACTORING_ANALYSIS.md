# Pages Refactoring Analysis

## Summary of Data Patterns

### 1. **Home Page** (`src/pages/home`)

- **Pattern**: Static UI configuration in constants
- **Data source**: `SITUATIONS` array with metadata (id, titleKey, hintKey, icon)
- **Content loading**: No dynamic content - uses translation keys for i18n
- **Needs refactoring**: **NO**
- **Reason**: Home page is purely presentational UI configuration. Content is minimal and properly localized via i18n keys. No benefit from JSON extraction.

---

### 2. **About Page** (`src/pages/about`)

- **Pattern**: Hybrid - metadata + inline content mixed in constants
- **Data source**:
  - `INFO_SECTIONS`: Section titles and items with translation keys ✅
  - `SOURCES`: Hardcoded contact URLs and organizations
  - `CONTACT_EMAIL`: Single constant
- **Content loading**: Inline in `constants.ts`, no JSON loading
- **Needs refactoring**: **YES - MEDIUM PRIORITY**
- **Reason**:
  - `SOURCES` array is hardcoded metadata (organization names, URLs) that could be in JSON
  - Multi-language support not yet implemented for source names
  - If sources need updates, code change required
  - `INFO_SECTIONS` structure is already good (uses i18n keys)
  - Similar to resources problem: metadata mixed with structure

---

### 3. **Rights Page** (`src/pages/rights`)

- **Pattern**: **Already refactored!** ✅ Content loaded from JSON via `useRights()` hook
- **Data source**:
  - Falls back to inline `CORE_RIGHTS`, `SEARCHES_AND_WARRANTS`, `REMINDERS` in `constants.ts`
  - Loads from `/content/{lang}/rights.json` if available
- **Content loading**: `loadRights()` in `content.ts` with caching + language support
- **Needs refactoring**: **NO - Already optimized**
- **Reason**: Already has the refactored pattern! JSON-loaded with inline fallback, multi-language support, caching implemented.

---

### 4. **Situations (via Situation Detail & Search)** (`src/pages/situation-detail`)

- **Pattern**: **Already refactored!** ✅ Content loaded from JSON via `useSituations()` hook
- **Data source**:
  - Inline `SITUATION_DATA` in `constants.ts` (used as fallback)
  - Loads from `/content/{lang}/situations.json` if available
- **Content loading**: `loadSituations()` in `content.ts` with caching + language support
- **Needs refactoring**: **NO - Already optimized**
- **Reason**: Same pattern as rights. Detailed multi-step checklists, scripts, and conditionals all loaded from JSON with fallback.
- **Note**: `situations-search` page uses `useSituations()` - automatically benefits from JSON loading

---

### 5. **Situations Search Page** (`src/pages/situations-search`)

- **Pattern**: Derivative - uses situation data + adds search/filter logic
- **Data source**: Consumes `useSituations()` hook (from situation-detail)
- **Content loading**: Inherits JSON loading from `useSituations()`
- **Needs refactoring**: **NO - Already benefiting from parent refactoring**
- **Reason**: Page-specific logic (search, filtering, grouping) implemented in hooks. Data structure optimal. Pre-computed indexes (`SITUATIONS_BY_CONTEXT`, `SITUATION_ID_BY_TITLE`) avoid recalculation.

---

### 6. **Resources Page** (`src/pages/resources`)

- **Pattern**: **Already refactored!** ✅ Content loaded from JSON via hooks
- **Data source**:
  - Falls back to inline `RESOURCE_SECTIONS` in `constants.ts`
  - Loads from `/content/{lang}/resources.json` if available
  - Metadata (`RESOURCE_SECTION_METADATA`) separates titles/helpers from data
- **Content loading**: `loadResources()` in `content.ts` with caching + language support
- **Needs refactoring**: **NO - Already optimized**
- **Reason**: Clean separation of content (JSON) from UI metadata (TypeScript constants). Enrichment via `useEnrichedResources()` combines both cleanly.

---

## Refactoring Priority Queue

| Priority | Page              | Status        | Effort | Benefit |
| -------- | ----------------- | ------------- | ------ | ------- |
| 1        | About             | **CANDIDATE** | Low    | Medium  |
| —        | Rights            | ✅ Done       | —      | —       |
| —        | Situations        | ✅ Done       | —      | —       |
| —        | Resources         | ✅ Done       | —      | —       |
| —        | Situations Search | ✅ Done       | —      | —       |
| —        | Home              | N/A           | —      | —       |

---

## About Page: Specific Refactoring Opportunities

### Current State (Hardcoded)

```typescript
// constants.ts
export const SOURCES: readonly SourceItem[] = [
  {
    name: "American Civil Liberties Union (ACLU)",
    url: "https://www.aclu.org/know-your-rights",
  },
  // ... more hardcoded sources
];
```

### Potential Improvements

1. **Extract `SOURCES` to JSON**: Move organization metadata to `/content/{lang}/sources.json` or `/content/{lang}/about.json`
2. **Add localization**: Source organization names could vary by language (some organizations have language-specific names)
3. **Simplify constants.ts**: Keep only UI structure (`INFO_SECTIONS`) and metadata keys
4. **Add a `useAboutSources()` hook**: Consistent with other content loading patterns

### Recommendation

Create new JSON file structure:

```
/content/en/about.json
{
  "sources": [
    {
      "name": "American Civil Liberties Union (ACLU)",
      "url": "https://www.aclu.org/know-your-rights"
    },
    ...
  ]
}
```

---

## Summary: What's Already Optimized ✅

| Component  | Status        | Approach                                            |
| ---------- | ------------- | --------------------------------------------------- |
| Rights     | ✅ Refactored | JSON-loaded with inline fallback                    |
| Situations | ✅ Refactored | JSON-loaded with inline fallback                    |
| Resources  | ✅ Refactored | JSON-loaded with metadata enrichment                |
| Search     | ✅ Optimized  | Inherits from situations, with pre-computed indexes |
| About      | 🔸 Candidate  | Only `SOURCES` needs extraction                     |
| Home       | ✅ Optimal    | UI config only, no data content                     |

**Conclusion**: The project already has excellent patterns in place! Only the **About page's sources metadata** would benefit from the same JSON-loading treatment.
