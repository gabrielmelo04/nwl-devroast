# Open Graph Image for Roast Results

## Overview

Generate dynamic Open Graph images for roast result pages to improve social media sharing appearance.

## Goals

- Auto-generate OG images when roast pages are shared on social media
- Display score, verdict, language info, and roast feedback quote
- Use @vercel/og (Satori-based) for image rendering

## Architecture

### API Route

```
GET /api/og/[id] → image/png (1200x630)
```

- Receives roast ID from URL
- Fetches roast data from database
- Renders image using @vercel/og
- Returns image with proper caching headers
- Returns 404 if roast not found
- Returns 500 if database error

### Component Design (from Pencil)

| Element | Position | Style |
|---------|----------|-------|
| Logo | Top center | "> devroast" in accent-green |
| Score | Center top | "3.5" large, "/10" smaller |
| Verdict | Center | Dot + text (e.g., "needs_serious_help") |
| Info | Below verdict | "lang: javascript · 7 lines" |
| Quote | Bottom center | Feedback quote in quotes (max ~80 chars with ellipsis) |

**Dimensions**: 1200x630 px (standard OG)
**Background**: `#0a0a0a` (bg-page)

### Font Loading

- Use `fetchGoogleFont` from @vercel/og to load JetBrains Mono
- Font URL: Google Fonts or bundled font file

### Error Handling

- Invalid roast ID → Returns 404 with error image
- Database failure → Returns 500
- Missing quote → Display default message

## Integration

### Meta Tags

Add to `/roast/[id]/page.tsx`:

```html
<meta property="og:image" content="https://.../api/og/[id]" />
<meta property="og:title" content="devroast - verdict" />
<meta property="og:description" content="..." />
```

### Data Flow

1. User shares `/roast/[id]` link
2. Social crawler requests OG image URL
3. API route fetches roast from DB
4. @vercel/og renders component to PNG
5. Image returned with cache headers

## Dependencies

- `@vercel/og` (Satori-based image rendering)

## Acceptance Criteria

- [ ] API route returns valid PNG image
- [ ] Image displays correct score, verdict, language, quote
- [ ] Meta tags are present on roast page
- [ ] Image caches properly (1 day min)
- [ ] Returns 404 for invalid roast ID
- [ ] Handles missing quote gracefully
- [ ] Works with Twitter, Discord, WhatsApp, etc.
