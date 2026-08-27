import type { NextConfig } from "next";
import { defaultLocale } from "./app/i18n/config";

const previewHostname = process.env.BASE44_PUBLIC_HOST_SUFFIX
  ? `3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`
  : undefined;

const nextConfig: NextConfig = {
  // Allow the Base44 preview's external origin to load dev modules. Without
  // this, vinext's dev-origin-check blocks the hydration entry and the app
  // renders as static HTML with no interactivity.
  allowedDevOrigins: previewHostname ? [previewHostname] : [],
  // Every route lives under /[locale], so `app/[locale]/layout.tsx` is the root
  // layout and there is no page at `/`. Send bare visits to the default
  // language. (Accept-Language negotiation would need middleware, which the
  // Cloudflare/vinext target does not run — the in-app switcher covers it.)
  async redirects() {
    return [{ source: "/", destination: `/${defaultLocale}`, permanent: false }];
  },
};

export default nextConfig;
