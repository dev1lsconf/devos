// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Pooya Parsa <pooya@pi0.io>
// The Docs window (components/Docs.tsx): devOS documentation rendered in-app
// from bundled markdown, as a desktop window (wm.ts), singleton like Settings.
// Opened from its launcher app (apps/system/docs.ts), pinned in Dock by default.
import { createElement } from "react";
import type { AppMeta } from "./apps/types.ts";
import { Docs } from "./components/Docs.tsx";
import { DocsIcon } from "./components/icons.tsx";
import { hideDisplay } from "./display.ts";
import { wm, wm$ } from "./wm.ts";

/** Canonical devOS docs URL (override with VITE_DOCS_URL). */
export const DOCS_URL = (import.meta.env.VITE_DOCS_URL?.trim() || "https://github.com/dev1lsconf/devos/blob/main/docs/devos/index.md").replace(/\/+$/, "") + "/";

/** The window's WM id (its body's root is #docs). */
export const DOCS_WIN = "docs";
const DOCS_DOCK = "dock-docs";
/** Window descriptor / Docs page app meta. */
export const DOCS: AppMeta = { id: "docs", title: "Docs", glyph: DocsIcon };

function firstGeom(): { w: number; h: number; x?: number; y?: number } {
	const { area } = wm$.get();
	if (!area.w || !area.h) return { w: 1100, h: 760 };
	const w = Math.round(Math.min(1280, area.w - 32, Math.max(560, area.w * 0.78)));
	const h = Math.round(Math.min(area.h - 16, Math.max(400, area.h * 0.92)));
	return { w, h, x: Math.max(0, Math.round((area.w - w) / 2)), y: Math.max(0, Math.round((area.h - h) / 2)) };
}

/** Open the Docs window, or show and focus it where it is. */
export function openDocs(): void {
	hideDisplay();
	if (wm.get(DOCS_WIN)) { wm.focus(DOCS_WIN); return; }
	wm.open({
		id: DOCS_WIN, meta: DOCS, dockId: DOCS_DOCK, minW: 360, minH: 260, ...firstGeom(),
		content: createElement(Docs, { id: DOCS_WIN }),
	});
}
