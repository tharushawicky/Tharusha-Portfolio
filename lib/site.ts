/**
 * The deployed origin, or null when none is configured. On Vercel the
 * production domain is provided automatically at build time.
 */
const explicit = process.env.NEXT_PUBLIC_SITE_URL;
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl: string | null = explicit
  ? explicit.replace(/\/$/, "")
  : vercel
    ? "https://" + vercel
    : null;
