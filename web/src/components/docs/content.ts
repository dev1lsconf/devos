// SPDX-License-Identifier: MIT
// Bundled devOS docs for in-app rendering (no cross-origin iframe/COEP issues).

export interface DocPage { id: string; title: string; file: string; md: string }

import readme from "../../../../README.md?raw";
import indexMd from "../../../../docs/devos/index.md?raw";
import deployment from "../../../../docs/DEPLOYMENT.md?raw";
import branding from "../../../../docs/devos-branding.md?raw";
import roadmap from "../../../../docs/ROADMAP.md?raw";

export const DOC_PAGES: DocPage[] = [
	{ id: "index", title: "devOS Docs", file: "docs/devos/index.md", md: indexMd },
	{ id: "readme", title: "README", file: "README.md", md: readme },
	{ id: "deployment", title: "Deployment", file: "docs/DEPLOYMENT.md", md: deployment },
	{ id: "branding", title: "Branding boundary", file: "docs/devos-branding.md", md: branding },
	{ id: "roadmap", title: "Roadmap", file: "docs/ROADMAP.md", md: roadmap },
];

export const DOC_BY_ID = new Map(DOC_PAGES.map((p) => [p.id, p]));
export const DEFAULT_DOC = "index";
