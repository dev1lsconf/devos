#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Stage a GitHub release's kernel/distro assets for a self-contained local
// build (KW_LOCAL=1). Used by Vercel builds so the page serves assets from the
// same origin instead of the release mirror.
import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TAG = process.env.KW_KERNEL_RELEASE || "v0.3.0-261207-8a09fc1";
const REPO = process.env.KW_KERNEL_REPO || "pithings/unkernel";
const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const BUNDLE_DIR = path.join(ROOT, "vendor/build/bundle");
const DISTRO_DIR = path.join(ROOT, "vendor/build/distro");
const GL_DIR = path.join(ROOT, "vendor/build/gl-wasm");
const VK_DIR = path.join(ROOT, "vendor/build/vk");

const ASSETS = [
	{ name: "unkernel.wasm", dir: BUNDLE_DIR },
	{ name: "alpine.erofs", dir: DISTRO_DIR },
	{ name: "debian.erofs", dir: DISTRO_DIR },
	{ name: "virgl.mjs", dir: GL_DIR },
	{ name: "virgl.wasm", dir: GL_DIR },
	{ name: "kwvk-naga.wasm", dir: VK_DIR },
];

async function exists(p) {
	try { await stat(p); return true; } catch { return false; }
}

async function download(name, dest) {
	if (await exists(dest)) {
		console.log(`[stage] keep ${dest}`);
		return;
	}
	const url = `https://github.com/${REPO}/releases/download/${TAG}/${name}`;
	console.log(`[stage] ${url}`);
	const res = await fetch(url, { redirect: "follow" });
	if (!res.ok) throw new Error(`${url}: ${res.status} ${res.statusText}`);
	const buf = Buffer.from(await res.arrayBuffer());
	await writeFile(dest, buf);
	console.log(`[stage] wrote ${dest} (${buf.length} bytes)`);
}

for (const dir of [BUNDLE_DIR, DISTRO_DIR, GL_DIR, VK_DIR]) await mkdir(dir, { recursive: true });
for (const a of ASSETS) await download(a.name, path.join(a.dir, a.name));
console.log(`[stage] done (${TAG})`);
