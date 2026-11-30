// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Pooya Parsa <pooya@pi0.io>
// The Docs window's body (docs.ts opens the window, wm.ts draws its frame):
// in-app devOS documentation. Cross-origin isolated pages (COEP require-corp)
// cannot reliably embed external docs sites without matching COEP/CORP headers,
// especially in Firefox/Zen (NS_ERROR_DOM_COEP_FAILED), so docs are rendered
// in-app with links to the canonical GitHub docs/README.
import { useEffect, useRef } from "react";
import { DOCS_URL } from "../docs.ts";
import { useWm, wm } from "../wm.ts";
import { DocsIcon, ExternalIcon } from "./icons.tsx";

const PRESS_MS = 1000;
const tool = "grid h-7 w-7 flex-none place-items-center rounded-md text-muted transition-colors hover:bg-ink/8 hover:text-fg disabled:pointer-events-none disabled:opacity-40 pointer-coarse:h-10 pointer-coarse:w-10";

const SECTIONS: Array<{ title: string; desc: string; href: string; label: string }> = [
	{ title: "devOS docs (official)", desc: "Canonical devOS documentation landing in the repository.", href: "https://github.com/dev1lsconf/devos/blob/main/docs/devos/index.md", label: "docs/devos/index.md" },
	{ title: "Getting started", desc: "Quick start, screenshots, dev commands, and project overview.", href: "https://github.com/dev1lsconf/devos#readme", label: "README" },
	{ title: "Deployment", desc: "GitHub Pages/Vercel/self-host, VITE_BASE, COOP/COEP, env overrides.", href: "https://github.com/dev1lsconf/devos/blob/main/docs/DEPLOYMENT.md", label: "DEPLOYMENT.md" },
	{ title: "Branding boundary", desc: "devOS product identity vs upstream unkernel compatibility/attribution.", href: "https://github.com/dev1lsconf/devos/blob/main/docs/devos-branding.md", label: "devos-branding.md" },
	{ title: "Roadmap & project", desc: "Priorities, backlog, and issue candidates.", href: "https://github.com/dev1lsconf/devos/blob/main/docs/ROADMAP.md", label: "ROADMAP.md" },
	{ title: "Wiki / internal docs", desc: "Additional project notes in the docs/wiki and docs/project folders.", href: "https://github.com/dev1lsconf/devos/tree/main/docs", label: "docs/" },
	{ title: "Upstream engine reference", desc: "Low-level unkernel/SDK/kernel internals and compatibility reference.", href: "https://docs.unkernel.dev/", label: "docs.unkernel.dev" },
];

export function Docs({ id }: { id: string }) {
	const focused = useWm((s) => s.focused === id);
	const root = useRef<HTMLDivElement>(null);
	const pressed = useRef(0);

	useEffect(() => {
		const r = root.current, at = document.activeElement;
		if (!r) return;
		if (focused) {
			if (at && r.contains(at)) return;
			if (performance.now() - pressed.current < PRESS_MS) return;
			r.focus({ preventScroll: true });
		} else if (at && r.contains(at)) {
			r.focus({ preventScroll: true });
			r.blur();
		}
	}, [focused]);

	return (
		<div id={id} ref={root} tabIndex={-1} aria-label="devOS documentation" className="absolute inset-0 flex flex-col outline-none"
			onPointerDownCapture={() => { pressed.current = performance.now(); wm.focus(id); }}>
			<div className="relative flex flex-none items-center gap-1 border-b border-line bg-surface px-1.5 py-1 pointer-coarse:gap-1.5 pointer-coarse:py-1.5">
				<span className="flex h-7 min-w-0 flex-1 items-center gap-2 truncate px-1.5 font-mono text-[12.5px] text-faint pointer-coarse:h-10">
					<DocsIcon size={12} />
					<span className="truncate">devOS docs</span>
				</span>
				<a id={`${id}-tab`} href={DOCS_URL} target="_blank" rel="noopener" className={tool} title="Open official docs in a new tab" aria-label="Open the docs in a new tab"><ExternalIcon /></a>
			</div>
			<div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">
				<div className="mx-auto max-w-4xl">
					<div className="rounded-2xl border border-line bg-surface/35 p-5">
						<p className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Official documentation</p>
						<h2 className="mt-2 text-[22px] font-semibold text-fg">devOS Docs</h2>
						<p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-muted">
							devOS is a browser-first Linux desktop: real Linux in WebAssembly with a hackable desktop UX. These are the canonical project docs; external links open in a new tab to avoid COEP/embed issues.
						</p>
						<div className="mt-4 flex flex-wrap gap-2">
							<a href={DOCS_URL} target="_blank" rel="noopener" className="btn btn-sm">Open README</a>
							<a href="https://github.com/dev1lsconf/devos" target="_blank" rel="noopener" className="btn btn-sm">Repository</a>
							<a href="https://dev1lsconf.github.io/devos/" target="_blank" rel="noopener" className="btn btn-sm">Live devOS</a>
						</div>
					</div>

					<div className="mt-4 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
						<section className="rounded-xl border border-line bg-surface/20 p-4">
							<h3 className="text-[13px] font-medium text-fg">Quick start</h3>
							<pre className="mt-3 overflow-x-auto rounded-lg border border-line bg-bg/60 p-3 font-mono text-[12px] leading-relaxed text-muted"><code>{`pnpm install
pnpm dev:web

# checks
pnpm typecheck:web
pnpm build:web`}</code></pre>
							<p className="mt-3 text-[12px] leading-relaxed text-muted">
								For GitHub Pages project deploys, set <code className="rounded bg-bg px-1 py-0.5 text-fg">VITE_BASE=/devos/</code>. For Vercel/root domains, use <code className="rounded bg-bg px-1 py-0.5 text-fg">VITE_BASE=/</code>.
							</p>
						</section>

						<section className="rounded-xl border border-line bg-surface/20 p-4">
							<h3 className="text-[13px] font-medium text-fg">Common runtime notes</h3>
							<ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-muted">
								<li><span className="text-fg">COOP/COEP:</span> required for full cross-origin isolated/Wasm capabilities.</li>
								<li><span className="text-fg">Docs window:</span> rendered in-app to avoid COEP iframe failures in Firefox/Zen.</li>
								<li><span className="text-fg">Official source:</span> GitHub docs/README are canonical until a dedicated docs site is published.</li>
							</ul>
						</section>
					</div>

					<div className="mt-4 grid gap-3 sm:grid-cols-2">
						{SECTIONS.map((s) => (
							<a key={s.href} href={s.href} target="_blank" rel="noopener" className="group rounded-xl border border-line bg-surface/20 p-4 transition-colors hover:bg-surface/35 hover:border-line-strong">
								<div className="flex items-start justify-between gap-3">
									<h3 className="text-[13px] font-medium text-fg">{s.title}</h3>
									<span className="text-faint group-hover:text-muted"><ExternalIcon size={13} /></span>
								</div>
								<p className="mt-1 text-[12px] leading-relaxed text-muted">{s.desc}</p>
								<p className="mt-3 font-mono text-[11px] text-faint">{s.label}</p>
							</a>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
