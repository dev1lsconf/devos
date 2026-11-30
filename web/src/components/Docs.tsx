// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Pooya Parsa <pooya@pi0.io>
// The Docs window's body (docs.ts opens the window, wm.ts draws its frame):
// devOS documentation rendered in-app from bundled markdown. External links
// open in a new tab; no cross-origin iframe (COEP-safe).
import { useEffect, useRef, useState } from "react";
import { DOCS_URL } from "../docs.ts";
import { useWm, wm } from "../wm.ts";
import { DocsIcon, ExternalIcon } from "./icons.tsx";
import { DocMarkdown } from "./docs/DocContent.tsx";
import { DEFAULT_DOC, DOC_BY_ID, DOC_PAGES } from "./docs/content.ts";

const PRESS_MS = 1000;
const tool = "grid h-7 w-7 flex-none place-items-center rounded-md text-muted transition-colors hover:bg-ink/8 hover:text-fg disabled:pointer-events-none disabled:opacity-40 pointer-coarse:h-10 pointer-coarse:w-10";

const GITHUB_DOCS = "https://github.com/dev1lsconf/devos/blob/main/";

export function Docs({ id }: { id: string }) {
	const focused = useWm((s) => s.focused === id);
	const root = useRef<HTMLDivElement>(null);
	const pressed = useRef(0);
	const [pageId, setPageId] = useState(DEFAULT_DOC);
	const page = DOC_BY_ID.get(pageId) ?? DOC_BY_ID.get(DEFAULT_DOC)!;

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
				<a id={`${id}-tab`} href={GITHUB_DOCS + page.file} target="_blank" rel="noopener" className={tool} title="Open this page on GitHub" aria-label="Open this page on GitHub"><ExternalIcon /></a>
			</div>
			<div className="flex min-h-0 flex-1">
				<nav className="hidden w-52 flex-none overflow-auto border-r border-line bg-surface/20 p-2 sm:block" aria-label="Documentation pages">
					{DOC_PAGES.map((p) => (
						<button key={p.id} type="button" onClick={() => setPageId(p.id)}
							className={`w-full rounded-md px-2.5 py-1.5 text-left text-[12px] transition-colors ${p.id === pageId ? "bg-bg/70 text-fg" : "text-muted hover:bg-bg/40 hover:text-fg"}`}>
							{p.title}
						</button>
					))}
					<div className="mt-3 border-t border-line pt-3">
						<a href="https://docs.unkernel.dev/" target="_blank" rel="noopener" className="block rounded-md px-2.5 py-1.5 text-[12px] text-faint hover:bg-bg/40 hover:text-fg">Upstream engine ref ↗</a>
					</div>
				</nav>
				<div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">
					<div className="mx-auto max-w-3xl">
						<div className="mb-4 flex flex-wrap items-center gap-2 sm:hidden">
							<label className="text-[12px] text-faint" htmlFor={`${id}-page`}>Page</label>
							<select id={`${id}-page`} value={pageId} onChange={(e) => setPageId(e.currentTarget.value)} className="rounded-md border border-line bg-bg px-2 py-1 text-[12px] text-fg">
								{DOC_PAGES.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
							</select>
						</div>
						<DocMarkdown md={page.md} />
						<div className="mt-8 border-t border-line pt-4 text-[12px] text-faint">
							<span>Source: </span>
							<a href={GITHUB_DOCS + page.file} target="_blank" rel="noopener" className="text-muted underline decoration-line-strong underline-offset-2 hover:text-fg">{page.file}</a>
							<span className="mx-2">·</span>
							<a href={DOCS_URL} target="_blank" rel="noopener" className="text-muted underline decoration-line-strong underline-offset-2 hover:text-fg">Canonical docs URL</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
