// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Pooya Parsa <pooya@pi0.io>
// About: credits, the licenses (/licenses.md) and the build
// (vite.config.ts's __KW_BUILD__: the base bundle's Linux release and where it
// came from; the distro image, the store's distro). AboutInfo is Settings'
// About section (Settings.tsx), which the top bar's Control Center
// (ControlCenter.tsx) and the prefix, a (keys.ts), open (openAbout()).
import type { ReactNode } from "react";
import { openSection } from "../sysapps.ts";
import { KW } from "../kw.ts";
import { REPO, UPSTREAM_REPO } from "../config.ts";
import { useStore } from "../store.ts";
import { DevOsAscii } from "./DevOsAscii.tsx";
/* (unused icon import removed) */

const B = __KW_BUILD__;

const day = (iso: string) => (iso ? new Date(iso).toISOString().slice(0, 10) : "");

const A = ({ href, children }: { href: string; children: ReactNode }) => (
	<a href={href} target="_blank" rel="noopener" className="text-fg underline decoration-line-strong underline-offset-3 hover:decoration-fg">{children}</a>
);

function Row({ k, children }: { k: string; children: ReactNode }) {
	return (
		<>
			<dt className="text-faint">{k}</dt>
			<dd className="min-w-0 break-words text-muted">{children}</dd>
		</>
	);
}

/** Open Settings on About (the top bar's Control Center, and the prefix, a). */
export function openAbout(): void {
	openSection("about");
}

/** The build and the credits (Settings' About section). */
export function AboutInfo() {
	const commit = B.commit.slice(0, 7);
	const distro = useStore((s) => s.distro);
	return (
		<div id="about" className="max-w-2xl leading-relaxed select-text">
			<div className="rounded-xl border border-line bg-surface/30 p-4">
				<DevOsAscii className="mb-3" />
				<p className="text-[14px] text-muted"><b className="font-semibold text-fg">devOS</b> is a browser-first Linux desktop. It runs real Linux in WebAssembly with a hackable desktop UX, while keeping upstream engine compatibility and attribution where required.</p>
				<div className="mt-3 flex flex-wrap gap-2">
					<button type="button" className="btn btn-sm" onClick={() => KW.ui?.openOnboarding()}>Show welcome</button>
					<a href={REPO} target="_blank" rel="noopener" className="btn btn-sm">Repository</a>
				</div>
			</div>

			<dl className="mt-4 grid gap-x-4 gap-y-2 rounded-xl border border-line bg-surface/20 p-4 text-[12px] sm:grid-cols-[8ch_1fr]">
				<Row k="source"><A href={REPO}>github.com/dev1lsconf/devos</A></Row>
				<Row k="engine">Powered by <A href={UPSTREAM_REPO}>unkernel</A> <span className="text-faint">(Linux {B.linux || "?"})</span></Row>
				<Row k="distro">{distro ? <>{distro.image || distro.name}<span className="text-faint">, {distro.url}</span></> : "none (base shell)"}</Row>
				<Row k="build">{commit ? <A href={`${REPO}/commit/${B.commit}`}>{commit}</A> : "dev"}{B.date && <span className="text-faint">, {day(B.date)}</span>}{B.kernel && <span className="text-faint"> · {B.kernel === "local" ? "local kernel" : B.kernel}</span>}</Row>
			</dl>

			<p className="mt-4 text-[12px] leading-relaxed text-muted">
				Open-source foundations: <A href="https://kernel.org/">Linux</A>, <A href={UPSTREAM_REPO}>unkernel</A>,{" "}
				<A href="https://gitlab.freedesktop.org/virgl/virglrenderer">virglrenderer</A>, <A href="https://mesa3d.org/">Mesa</A>,{" "}
				<A href="https://emscripten.org/">Emscripten</A>, <A href="https://github.com/pithings/wland">wland</A>,{" "}
				<A href="https://wterm.dev/">wterm</A>, <A href="https://alpinelinux.org/">Alpine</A>, <A href="https://www.debian.org/">Debian</A>.
			</p>
			<p className="mt-4 border-t border-line pt-3 text-[12px] text-muted">
				Maintained by <A href="https://github.com/dev1lsconf">dev1lsconf</A>. Upstream engine by <A href="https://github.com/pi0">Pooya Parsa</A>.{" "}
				<span className="text-faint">· <A href={`${REPO}/blob/main/docs/devos-branding.md`}>branding boundary</A> · <A href="/licenses.md">licenses</A></span>
			</p>
		</div>
	);
}
