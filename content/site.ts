/**
 * The site's public origin. Every absolute URL (metadataBase, sitemap, robots)
 * reads it from here, so the domain is written in exactly one place.
 *
 * On Vercel it comes from the project's production domain automatically, which
 * means a custom domain added later is picked up on the next deploy. Set
 * SITE_URL to override it. Locally it falls back to the dev server.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL

export const siteUrl = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
