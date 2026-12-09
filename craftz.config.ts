/** @prose
 * # Departures
 *
 * Where this repository departs from craftz's rules, as `craftz rules holds` says.
 */
export default {
  hold: {
    "tools-typescript":
      "svelte-check accepts TypeScript 5 and 6 only. Move when its peer range takes 7.",
    "cloudflare-config":
      "cf can't deploy SvelteKit, since the adapter doesn't write cf's Build Output. Move when it does.",
    "tools-tsconfig":
      "SvelteKit needs $app/types in types, and checkJs off, or svelte-check reads the Worker wrangler builds. Move when either changes.",
  },

  codeHealth: {
    complexity: { target: 20, over: 0 },
    functionLoc: { target: 50, over: 1 },
    depth: { target: 4, over: 0 },
    params: { target: 4, over: 0 },
    fileLoc: { target: 300, over: 0 },
  },
};
