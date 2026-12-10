/** @prose
 * # Departures
 *
 * Where this repository departs from craftz's rules, as `craftz rules holds` says.
 */
export default {
  hold: {
    "tools-typescript":
      "svelte-check accepts TypeScript 5 and 6 only. Move when its peer range takes 7.",
    "tools-tsconfig":
      "SvelteKit needs $app/types in types, and its generated $app/tsconfig in extends. Move when it doesn't.",
  },

  codeHealth: {
    complexity: { target: 20, over: { 20: 0 } },
    functionLoc: { target: 50, over: { 50: 1 } },
    depth: { target: 4, over: { 4: 0 } },
    params: { target: 4, over: { 4: 0 } },
    fileLoc: { target: 300, over: { 300: 0 } },
  },
};
