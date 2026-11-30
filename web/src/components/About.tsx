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
		<div id="about" className="leading-relaxed select-text">
			<p className="text-muted"><b className="font-semibold text-fg">devOS</b> is a browser-first Linux desktop experience. It runs a real Linux environment in WebAssembly and keeps upstream engine compatibility where it matters.</p>
			<dl className="mt-4 grid grid-cols-[8ch_1fr] gap-x-4 gap-y-1 tabular-nums">
				<Row k="source"><A href={REPO}>github.com/dev1lsconf/devos</A></Row>
				<Row k="engine">Powered by <A href={UPSTREAM_REPO}>unkernel</A> <span className="text-faint">(Linux {B.linux || "?"})</span></Row>
				<Row k="distro">{distro ? <>{distro.image || distro.name}<span className="text-faint">, {distro.url}</span></> : "none (base shell)"}</Row>
				<Row k="build">{commit ? <A href={`${REPO}/commit/${B.commit}`}>{commit}</A> : "dev"}{B.date && <span className="text-faint">, {day(B.date)}</span>}{B.kernel && <span className="text-faint"> · {B.kernel === "local" ? "local kernel" : B.kernel}</span>}</Row>
			</dl>
			<p className="mt-4 text-[12px] text-muted">
				devOS builds on open-source foundations: <A href="https://kernel.org/">Linux</A>, <A href={UPSTREAM_REPO}>unkernel</A>,{" "}
				<A href="https://gitlab.freedesktop.org/virgl/virglrenderer">virglrenderer</A>, <A href="https://mesa3d.org/">Mesa</A>,{" "}
				<A href="https://emscripten.org/">Emscripten</A>, <A href="https://github.com/pithings/wland">wland</A>,{" "}
				<A href="https://wterm.dev/">wterm</A>, <A href="https://alpinelinux.org/">Alpine</A> and <A href="https://www.debian.org/">Debian</A>.
			</p>
			<p className="mt-5 border-t border-line pt-3 text-[12px] text-muted">
				devOS fork maintained by <A href="https://github.com/dev1lsconf">dev1lsconf</A>. Upstream engine created by <A href="https://x.com/_pi0_">Pooya Parsa</A> (<A href="https://github.com/pi0">pi0</A>).{" "}
				<span className="text-faint">· <A href={`${REPO}/blob/main/docs/devos-branding.md`}>branding boundary</A> · <A href="/licenses.md">licenses</A></span>
			</p>
			<button type="button" className="btn btn-sm mt-4" onClick={() => KW.ui?.openOnboarding()}>Show welcome</button>
		</div>
	);
}
