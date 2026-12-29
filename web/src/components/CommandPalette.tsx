// SPDX-License-Identifier: MIT
// Command palette / window switcher: fuzzy search over windows, apps, commands, and recent actions.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { APPS } from "../apps/index.ts";
import { windowName } from "../appwindows.ts";
import { COMMANDS, keyFor, PREFIX_SHORT } from "../keys.ts";
import { launch, unavailable } from "../launcher.ts";
import { KW } from "../kw.ts";
import { useStore } from "../store.ts";
import { useWm, wm } from "../wm.ts";
import { AppGlyph, MetaIcon, SearchIcon } from "./icons.tsx";

type Kind = "window" | "app" | "command" | "setting";
interface Item {
	id: string;
	kind: Kind;
	title: string;
	detail?: string;
	icon: ReactNode;
	key?: string;
	recent?: boolean;
	disabled?: boolean;
	run: () => void;
}

function fuzzy(q: string, text: string): number {
	if (!q) return 1;
	const t = text.toLowerCase(), needle = q.toLowerCase().trim();
	if (!needle) return 1;
	if (t === needle) return 100;
	if (t.startsWith(needle)) return 80;
	const idx = t.indexOf(needle);
	if (idx >= 0) return 60 - Math.min(idx, 20);
	let ti = 0, score = 0, streak = 0;
	for (const ch of needle) {
		const found = t.indexOf(ch, ti);
		if (found < 0) return 0;
		streak = found === ti ? streak + 2 : 0;
		score += 5 + streak - Math.min(found - ti, 5);
		ti = found + 1;
	}
	return score;
}

const KIND_LABEL: Record<Kind, string> = { window: "Windows", app: "Apps", command: "Commands", setting: "Settings" };
const KIND_ORDER: Kind[] = ["window", "app", "command", "setting"];

export function CommandPalette() {
	const pal = useStore((s) => s.palette);
	const recents = useStore((s) => s.recents);
	const wmState = useWm((s) => s);
	const [sel, setSel] = useState(0);
	const input = useRef<HTMLInputElement>(null);
	const list = useRef<HTMLDivElement>(null);
	const ui = KW.ui!;

	useEffect(() => {
		if (!pal.open) return;
		setSel(0);
		const t = setTimeout(() => input.current?.focus({ preventScroll: true }), 20);
		return () => clearTimeout(t);
	}, [pal.open, pal.mode]);

	const items = useMemo<Item[]>(() => {
		const q = pal.query.trim().toLowerCase();
		const out: Item[] = [];
		const recentScore = (id: string) => {
			const i = recents.indexOf(id);
			return i < 0 ? 0 : (20 - i) * 4;
		};

		const windows = [...wmState.windows].reverse();
		for (const w of windows) {
			const title = windowName(w);
			const detail = w.minimized ? "minimized" : w.id === wmState.focused ? "focused" : "open";
			const score = fuzzy(q, `${title} ${w.meta.title} ${w.id} window`) + recentScore(`win:${w.id}`) + (w.id === wmState.focused ? -5 : 0);
			if (q && score <= 0) continue;
			out.push({
				id: `win:${w.id}`, kind: "window", title, detail: `${w.meta.title}${detail ? ` · ${detail}` : ""}`,
				icon: <MetaIcon meta={w.meta} size={16} />, recent: recents.includes(`win:${w.id}`),
				run: () => { wm.focus(w.id); ui.noteRecent(`win:${w.id}`); ui.closePalette(); },
			});
		}

		for (const app of APPS) {
			if (app.hidden) continue;
			const why = unavailable(app);
			const score = fuzzy(q, `${app.title} ${app.id} ${app.desc ?? ""} app`) + recentScore(`app:${app.id}`) + (why ? -30 : 0);
			if (q && score <= 0) continue;
			out.push({
				id: `app:${app.id}`, kind: "app", title: app.title, detail: why ?? app.desc ?? "Open app",
				icon: <span style={{ backgroundImage: `linear-gradient(135deg, ${app.colors?.[0] ?? "#52525b"}, ${app.colors?.[1] ?? "#18181b"})` }} className="grid size-5 place-items-center rounded-[22%] text-[11px] text-white"><AppGlyph icon={app.icon ?? app.title[0]!} className="size-[62%]" /></span>,
				recent: recents.includes(`app:${app.id}`), disabled: !!why,
				run: () => { ui.noteRecent(`app:${app.id}`); ui.closePalette(); void launch(app); },
			});
		}

		for (const cmd of COMMANDS) {
			if (cmd.hidden) continue;
			const score = fuzzy(q, `${cmd.label} ${cmd.brief} ${cmd.id} command`) + recentScore(`cmd:${cmd.id}`);
			if (q && score <= 0) continue;
			out.push({
				id: `cmd:${cmd.id}`, kind: "command", title: cmd.label, detail: "Command", key: `${PREFIX_SHORT} ${keyFor(cmd.id)}`,
				icon: <span className="grid size-5 place-items-center rounded bg-ink/10 font-mono text-[10px] text-muted">⌘</span>,
				recent: recents.includes(`cmd:${cmd.id}`),
				run: () => { ui.noteRecent(`cmd:${cmd.id}`); ui.closePalette(); cmd.run(); },
			});
		}

		const settings = [
			{ id: "set:appearance", title: "Settings: Appearance", detail: "Theme, wallpaper, reduce effects", run: () => { KW.ui?.closePalette(); import("../sysapps.ts").then((m) => m.openSection("desktop")); } },
			{ id: "set:display", title: "Settings: Display and sound", detail: "Font size, display, GL, sound", run: () => { KW.ui?.closePalette(); import("../sysapps.ts").then((m) => m.openSection("display")); } },
			{ id: "set:shortcuts", title: "Settings: Keyboard shortcuts", detail: "Shortcut reference", run: () => { KW.ui?.closePalette(); import("../sysapps.ts").then((m) => m.openSection("keys")); } },
		];
		for (const s of settings) {
			const score = fuzzy(q, `${s.title} ${s.detail}`) + recentScore(s.id);
			if (q && score <= 0) continue;
			out.push({ id: s.id, kind: "setting", title: s.title, detail: s.detail, icon: <span className="grid size-5 place-items-center rounded bg-ink/10 text-[11px] text-muted">⚙</span>, recent: recents.includes(s.id), run: () => { ui.noteRecent(s.id); s.run(); } });
		}

		if (pal.mode === "switcher") return out.filter((i) => i.kind === "window");
		const rank = (i: Item) => (q ? 0 : recentScore(i.id)) + (i.disabled ? -100 : 0) + (i.kind === "window" ? 5 : 0);
		return out.sort((a, b) => rank(b) - rank(a) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.title.localeCompare(b.title));
	}, [pal.query, pal.mode, wmState, recents]);

	useEffect(() => { setSel((s) => Math.min(s, Math.max(0, items.length - 1))); }, [items.length]);
	useEffect(() => { list.current?.querySelector(`[data-idx="${sel}"]`)?.scrollIntoView({ block: "nearest" }); }, [sel]);

	if (!pal.open) return null;

	const grouped = KIND_ORDER.map((k) => ({ kind: k, items: items.filter((i) => i.kind === k) })).filter((g) => g.items.length);
	const flat = grouped.flatMap((g) => g.items);

	const run = (item: Item | undefined) => { if (item && !item.disabled) item.run(); };
	const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
		if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(flat.length - 1, s + 1)); }
		else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
		else if (e.key === "Enter") { e.preventDefault(); run(flat[sel]); }
		else if (e.key === "Escape") { e.preventDefault(); ui.closePalette(); }
		else if (e.key === "Tab" && pal.mode === "switcher") { e.preventDefault(); setSel((s) => (s + (e.shiftKey ? -1 : 1) + flat.length) % Math.max(1, flat.length)); }
	};

	return (
		<div id="command-palette" role="dialog" aria-modal="true" aria-label={pal.mode === "switcher" ? "Window switcher" : "Command palette"}
			className="fixed inset-0 z-(--z-launcher) flex items-start justify-center bg-black/55 px-4 pt-[min(12vh,72px)]"
			onMouseDown={(e) => { if (e.target === e.currentTarget) ui.closePalette(); }} onKeyDown={onKey}>
			<div className="w-full max-w-2xl overflow-hidden rounded-md border border-line-strong bg-[rgb(8_8_8/0.96)] shadow-[0_0_0_1px_rgba(125,207,255,0.08),0_24px_80px_rgba(0,0,0,0.75)]">
				<label className="flex items-center gap-2 border-b border-line px-4">
					<SearchIcon className="text-accent" />
					<input ref={input} value={pal.query} onChange={(e) => ui.setPaletteQuery(e.target.value)}
						placeholder={pal.mode === "switcher" ? "Switch window…" : "Search windows, apps, commands…"}
						aria-label="Command palette search" className="h-12 w-full bg-transparent font-mono text-[13px] text-fg outline-none placeholder:text-faint" />
					<span className="hidden rounded border border-line bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-faint sm:block">esc</span>
				</label>
				<div ref={list} className="max-h-[min(60vh,28rem)] overflow-y-auto p-2">
					{!flat.length && <p className="px-3 py-6 text-center text-[13px] text-faint">No results.</p>}
					{grouped.map((g) => (
						<div key={g.kind} className="mb-2">
							<div className="px-2 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{KIND_LABEL[g.kind]}</div>
							{g.items.map((item) => {
								const idx = flat.indexOf(item);
								const on = idx === sel;
								return (
									<button key={item.id} data-idx={idx} type="button" disabled={item.disabled}
										onMouseEnter={() => setSel(idx)} onClick={() => run(item)}
										className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${on ? "bg-accent/12 text-fg ring-1 ring-accent/25" : "text-muted hover:bg-ink/6 hover:text-fg"} ${item.disabled ? "opacity-45" : ""}`}>
										<span className={`flex size-6 flex-none items-center justify-center ${on ? "text-accent" : ""}`}>{item.icon}</span>
										<span className="min-w-0 flex-1">
											<span className="block truncate font-mono text-[13px]">{item.title}</span>
											{item.detail && <span className="block truncate text-[11px] text-faint">{item.detail}</span>}
										</span>
										{item.recent && !q(pal.query) && <span className="text-[10px] uppercase tracking-[0.06em] text-faint">recent</span>}
										{item.key && <span className="rounded border border-line bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-faint">{item.key}</span>}
									</button>
								);
							})}
						</div>
					))}
				</div>
				<div className="flex items-center justify-between border-t border-line px-3 py-2 font-mono text-[11px] text-faint">
					<span>{pal.mode === "switcher" ? "Tab/↑↓ navigate · Enter switch" : "↑↓ navigate · Enter run"}</span>
					<span>{flat.length} results</span>
				</div>
			</div>
		</div>
	);
}

function q(s: string) { return s.trim().length > 0; }
