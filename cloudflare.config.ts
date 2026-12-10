/** @prose
 * # How the site is deployed
 *
 * The Worker that serves the site, written as cf's config is. SvelteKit's Cloudflare adapter
 * reads it, builds the Worker and its static files into cf's Build Output, and `craftz deploy`
 * runs `cf deploy --prebuilt` on that.
 *
 * The custom domain needs the `amitkaps.com` zone on the same Cloudflare account. Cloudflare
 * creates the DNS record and the certificate on the first deploy.
 */
export default {
  worker: {
    name: "base",
    domains: ["base.amitkaps.com"],
    compatibilityDate: "2026-12-07",
    compatibilityFlags: ["nodejs_als"],
    workersDev: false,
    previewUrls: false,
  },
};
