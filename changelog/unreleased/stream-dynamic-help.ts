import type { Change } from '@absolutejs/changelog';

export const change: Change = {
	detail: "Hovering `<!-- absolute:stream dynamic -->` in an HTML template, an Angular component (inline template) or a Svelte component explains it: the Angular `@defer` or Svelte `{#await}` after it is a per-request hole in a partially pre-rendered page. Snippets `abs-defer-dynamic` (HTML), `abs-await-dynamic` (Svelte) and `abs-island-dynamic` (HTML) write the marked block and a dynamic island. `<absolute-island>` gains `dynamic` and `id` in completions and hovers.",
	kind: 'added',
	summary:
		'Hover and snippets for per-request holes: the absolute:stream dynamic marker and dynamic islands',
	symbols: []
};
