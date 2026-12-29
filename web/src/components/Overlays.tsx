// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Pooya Parsa <pooya@pi0.io>
// What shows over the desktop, all in the alert family of Dialog.tsx: the
// confirm dialog (ui.ask()), the paste dialog (the key bar's Paste where the
// Clipboard API is unavailable), the Resume card after Suspend (and the
// Continue card while paused) in the middle of the desktop, the card of a tab
// that gave way to the one with the data disk, and the toast, a
// small notification under the top bar. The boot's progress is the top
// bar's boot indicator (BootIndicator.tsx).
import { useEffect, useRef } from "react";
import { inSurface, isField } from "../focus.ts";
import { KW } from "../kw.ts";
import { useStore } from "../store.ts";
import { fmtMiB } from "../format.ts";
import { BOOT_PRESETS } from "../config.ts";
import { openSection } from "../sysapps.ts";
import { Alert, AlertButton, AlertContent, Dialog } from "./Dialog.tsx";
import { Mark } from "./icons.tsx";
import { DevOsAscii } from "./DevOsAscii.tsx";

/**
 * After Suspend: a card in the middle of the desktop with Resume, which
 * reloads the page and resumes (ui.resume()). Paused by hand (boot.ts,
 * autosuspend.ts Pause): the same card with Continue, which lets the held
 * machine go on. Not modal: App.tsx puts it over every window (the display,
 * the preview, the terminal windows), whose last screen shows dimmed behind
 * it; the dim takes no clicks, so the terminal still scrolls.
 *
 * Focus: Resume takes it when the card appears (the stopped machine takes no
 * keys), so Enter or Space resumes; not from a field or dialog the user is
 * in. Continue does not: any key typed for the guest continues (boot.ts
 * guestKey), so the focus stays in the terminal; Tab reaches the button.
 */
export function ResumeCard() {
	const suspended = useStore((s) => s.suspended);
	const paused = useStore((s) => s.paused);
	const bytes = useStore((s) => s.suspendedBytes);
	const resume = useRef<HTMLButtonElement>(null);
	useEffect(() => {
		if (!suspended) return;
		// Not ownsKeys(): from a Dock or top bar button (a Suspend picked there) Resume takes the focus.
		const a = document.activeElement;
		if (inSurface(a) || isField(a)) return;
		resume.current?.focus({ preventScroll: true });
	}, [suspended]);
	if (!suspended && !paused) return null;
	const msg = suspended
		? `The system is saved in this browser${bytes ? ` (${fmtMiB(bytes)})` : ""}.`
		: "The session is saved in this browser: you can close this tab.";
	return (
		<div id="resume-card" data-paused={(!suspended && paused) || undefined}
			className="pointer-events-none absolute inset-0 z-(--z-resume) grid place-items-center bg-black/30 px-4">
			<section role="region" aria-labelledby="resume-card-title" className="alert pointer-events-auto">
				<AlertContent id="resume-card" icon="pause" title={suspended ? "Suspended" : "Paused"} msg={msg} msgRole="status"
					actions={suspended
						? <AlertButton id="resume" ref={resume} kind="primary" aria-describedby="resume-card-msg" onClick={() => KW.ui!.resume()}>Resume</AlertButton>
						: <AlertButton id="continue" kind="primary" aria-describedby="resume-card-msg" onMouseDown={(e) => e.preventDefault()}
							onClick={() => { KW.continuePaused?.(); if (!KW.config.coarse) KW.term?.focus(); }}>Continue</AlertButton>} />
				{!suspended && !KW.config.coarse && <p className="alert-hint mt-2.5">or press any key</p>}
			</section>
		</div>
	);
}

/**
 * A tab that gave way to the one with the data disk (boot.ts claimDisk(),
 * Close this tab) where the browser would not close it: a card in the middle
 * of the desktop, as the Resume card, saying the system runs in the other
 * tab, with Try again (it boots here once that tab has closed, which the
 * page also notices by itself where it can) and a note on the last try.
 * Nothing boots behind it.
 */
export function OtherTabCard() {
	const note = useStore((s) => s.otherTab);
	const retry = useRef<HTMLButtonElement>(null);
	const shown = note !== null;
	useEffect(() => { if (shown) retry.current?.focus({ preventScroll: true }); }, [shown]);
	if (!shown) return null;
	return (
		<div id="other-tab-card" className="absolute inset-0 z-(--z-resume) grid place-items-center bg-black/30 px-4">
			<section role="region" aria-labelledby="other-tab-card-title" className="alert">
				<AlertContent id="other-tab-card" icon="pause" title="Open in another tab"
					msg="The system is running in another tab of this browser, which has the data disk. You can close this tab."
					actions={<AlertButton id="other-tab-retry" ref={retry} kind="primary" aria-describedby="other-tab-card-msg" onClick={() => KW.ui!.otherTabRetry()}>Try again</AlertButton>}>
					<p id="other-tab-card-note" role="status" className="alert-hint mt-2.5">{note}</p>
				</AlertContent>
			</section>
		</div>
	);
}

/**
 * The toast (ui.toast()): a small notification over everything that goes by
 * itself, under the top bar: at the top right, or at the top in the middle
 * on narrow screens (style.css .toast). The mark, the message, and maybe a
 * button (`action`, ui.toastAction()); a mouse click on it leaves the focus
 * where it was (the terminal). Only a toast with a button takes presses.
 */
export function Toast() {
	const t = useStore((s) => s.toast);
	// Keep the last message while it fades out.
	const last = useRef<{ msg: string; action?: string }>({ msg: "" });
	if (t) last.current = t;
	return (
		<div id="toast" role="status" aria-live="polite" data-show={!!t || undefined} data-action={!!t?.action || undefined} className="toast">
			<Mark size={20} className="flex-none" />
			<span className="min-w-0 break-words">{last.current.msg}</span>
			{t?.action && (
				<button id="toast-action" type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => KW.ui!.toastAction()}
					className="btn btn-sm flex-none">{t.action}</button>
			)}
		</div>
	);
}

/**
 * The paste dialog: a sheet near the top (clear of the on-screen keyboard)
 * with a text area to paste into; Send (or Ctrl-Enter, ⌘-Enter) types it
 * into the terminal, Cancel or Esc closes it. Enter makes a new line.
 */
export function PasteDialog() {
	const open = useStore((s) => s.pasteOpen);
	const text = useRef<HTMLTextAreaElement>(null);
	useEffect(() => { if (open && text.current) { text.current.value = ""; text.current.focus(); } }, [open]);
	const ui = KW.ui!;
	const send = () => ui.sendPaste(text.current?.value ?? "");
	return (
		<Dialog id="paste" open={open} onCancel={() => ui.closePaste()} size="sheet" labelledBy="paste-title" describedBy="paste-msg" className="alert-top"
			onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } }}>
			{open && (
				<AlertContent id="paste" title="Paste into the terminal" msg="Long-press the field and choose Paste, then Send."
					actions={<>
						<AlertButton id="paste-cancel" onClick={() => ui.closePaste()}>Cancel</AlertButton>
						<AlertButton id="paste-send" kind="primary" title="Send (Ctrl-Enter)" onClick={send}>Send</AlertButton>
					</>}>
					<textarea id="paste-text" ref={text} aria-label="Text to paste" placeholder="Paste here" autoCapitalize="off" autoComplete="off" spellCheck={false}
						className="field mt-3 block h-30 w-full resize-y p-2.5 text-left text-[13px] pointer-coarse:text-base" />
				</AlertContent>
			)}
		</Dialog>
	);
}

/**
 * The confirm dialog (ui.ask()): the open question as an Alert (Dialog.tsx),
 * #confirm with #confirm-ok and #confirm-cancel. OK has the focus, so Enter
 * confirms, as with confirm(); y confirms and n cancels too, as in tmux.
 * A question from the guest (`untrusted`, open.ts) confirms only after a
 * moment. ui.ts queues the questions: the next one shows when this one is
 * answered.
 */
export function Confirm() {
	const ask = useStore((s) => s.ask);
	const ui = KW.ui!;
	return (
		<Alert id="confirm" open={!!ask} seq={ask?.id} icon={ask?.icon} title={ask?.title ?? ""} msg={ask?.msg} detail={ask?.url}
			ok={ask?.ok ?? "OK"} cancel={ask?.cancel} danger={ask?.danger} untrusted={ask?.untrusted} yesNo={!ask?.required} required={ask?.required}
			onAnswer={(ok) => { if (ask) ui.answer(ok, ask.id); }} />
	);
}

/** First-run onboarding: what devOS is, /data, export/reset, shortcuts, and boot presets. */
export function Onboarding() {
	const open = useStore((s) => s.onboarding);
	const ui = KW.ui!;
	const close = () => ui.closeOnboarding(true);
	const pickPreset = (id: "dev" | "media" | "safe" | "minimal") => {
		ui.applyBootPreset(id);
		ui.closeOnboarding(true);
	};
	const quick = (label: string, run: () => void, primary = false) => (
		<button type="button" className={primary ? "btn btn-primary !h-8" : "btn !h-8"} onClick={run}>{label}</button>
	);
	return (
		<Dialog id="onboarding" open={open} onCancel={close} size="sheet" labelledBy="onboarding-title" describedBy="onboarding-msg"
			className="!w-[min(760px,calc(100vw-24px))] !text-left !font-mono">
			{open && (
				<div className="p-0">
					<div className="flex items-start gap-4 border-b border-line pb-4">
						<div className="min-w-0 flex-1">
							<DevOsAscii className="mb-3" />
							<p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">dev1lsconf/devos · browser linux desktop</p>
							<h2 id="onboarding-title" className="font-sans text-[20px] font-semibold leading-tight text-fg">Welcome to devOS</h2>
							<p id="onboarding-msg" className="mt-1 text-[13px] leading-relaxed text-muted">
								Linux real en WebAssembly, con escritorio hacker/mono. Tus cambios viven en <span className="font-medium text-fg">/data</span> en este navegador.
							</p>
							<div className="mt-3 flex flex-wrap gap-2">
								{quick("Abrir Settings", () => { ui.closeOnboarding(true); openSection("desktop"); }, true)}
								{quick("Ver log del kernel", () => { ui.closeOnboarding(true); openSection("log"); })}
								{quick("Copiar diagnóstico", () => void ui.copyDiagnostics())}
								{quick("Reiniciar", () => void ui.confirmReboot())}
							</div>
						</div>
					</div>

					<div className="mt-4 grid gap-4 md:grid-cols-2">
						<section className="rounded-md border border-line bg-bg/40 p-4">
							<h3 className="text-[10px] font-semibold uppercase tracking-[0.1em] text-faint">Qué saber</h3>
							<ul className="mt-3 space-y-3 text-[12px] leading-relaxed text-muted">
								<li className="flex gap-3"><span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded border border-line text-[10px] text-accent">1</span><span><span className="font-medium text-fg">Persistencia.</span> Archivos y cambios del root overlay quedan en <code className="rounded bg-surface px-1 py-0.5 text-[11px] text-fg">/data</code>.</span></li>
								<li className="flex gap-3"><span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded border border-line text-[10px] text-accent">2</span><span><span className="font-medium text-fg">Storage/Recovery.</span> <button type="button" className="underline decoration-line underline-offset-2 hover:text-fg" onClick={() => { ui.closeOnboarding(true); openSection("storage"); }}>Settings → Storage</button>: export/import/reset y safe mode.</span></li>
								<li className="flex gap-3"><span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded border border-line text-[10px] text-accent">3</span><span><span className="font-medium text-fg">Atajos.</span> <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] text-fg">Ctrl-A</kbd> / <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] text-fg">⌘J</kbd> y una tecla. Ver <button type="button" className="underline decoration-line underline-offset-2 hover:text-fg" onClick={() => { ui.closeOnboarding(true); openSection("keys"); }}>Keyboard</button>.</span></li>
							</ul>
						</section>

						<section className="rounded-md border border-line bg-bg/40 p-4">
							<h3 className="text-[10px] font-semibold uppercase tracking-[0.1em] text-faint">Boot presets</h3>
							<p className="mt-2 text-[12px] leading-relaxed text-muted">Elegí un preset (aplica al reiniciar).</p>
							<div className="mt-3 grid gap-2">
								{BOOT_PRESETS.map((p) => (
									<button key={p.id} type="button" className="group rounded-md border border-line bg-surface/40 px-3 py-2.5 text-left transition hover:border-accent/40 hover:bg-accent/6 focus-visible:outline-2 focus-visible:outline-accent"
										onClick={() => pickPreset(p.id)}>
										<div className="flex items-center justify-between gap-3">
											<span className="text-[12px] font-medium text-fg">{p.label}</span>
											<span className="font-mono text-[10px] text-faint group-hover:text-accent">select</span>
										</div>
										<p className="mt-0.5 text-[11px] leading-relaxed text-muted">{p.desc}</p>
									</button>
								))}
							</div>
						</section>
					</div>

					<div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
						<p className="text-[11px] text-faint">Repo: <a className="text-muted underline decoration-line underline-offset-2 hover:text-fg" href="https://github.com/dev1lsconf/devos" target="_blank" rel="noreferrer">github.com/dev1lsconf/devos</a> · reabrir en Settings → About.</p>
						<AlertButton id="onboarding-close" kind="primary" className="!flex-none !min-w-[140px]" onClick={close}>Entrar a devOS</AlertButton>
					</div>
				</div>
			)}
		</Dialog>
	);
}
