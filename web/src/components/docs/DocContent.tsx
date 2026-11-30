// SPDX-License-Identifier: MIT
import type { ReactNode } from "react";

/** Minimal markdown renderer for bundled devOS docs (headings, lists, code, paragraphs, links, inline code). */
export function DocMarkdown({ md }: { md: string }) {
	const lines = md.replace(/\r\n?/g, "\n").split("\n");
	const blocks: ReactNode[] = [];
	let i = 0, key = 0;
	const flushPara = (buf: string[]) => {
		const t = buf.join(" ").trim();
		if (t) blocks.push(<p key={key++} className="mt-3 text-[13px] leading-relaxed text-muted">{inline(t)}</p>);
		buf.length = 0;
	};
	while (i < lines.length) {
		const line = lines[i]!;
		if (/^```/.test(line)) {
			const code: string[] = [];
			i++;
			while (i < lines.length && !/^```/.test(lines[i]!)) { code.push(lines[i]!); i++; }
			i++;
			blocks.push(<pre key={key++} className="mt-3 overflow-x-auto rounded-lg border border-line bg-bg/60 p-3 font-mono text-[12px] leading-relaxed text-muted"><code>{code.join("\n")}</code></pre>);
			continue;
		}
		const h = /^(#{1,3})\s+(.*)$/.exec(line);
		if (h) {
			const level = h[1]!.length;
			const text = h[2]!;
			const cls = level === 1 ? "mt-0 text-[22px] font-semibold text-fg" : level === 2 ? "mt-6 text-[15px] font-semibold text-fg" : "mt-4 text-[13px] font-medium text-fg";
			const Tag = level === 1 ? "h2" : level === 2 ? "h3" : "h4";
			blocks.push(<Tag key={key++} className={cls}>{inline(text)}</Tag>);
			i++; continue;
		}
		if (/^\s*[-*]\s+/.test(line)) {
			const items: string[] = [];
			while (i < lines.length && /^\s*[-*]\s+/.test(lines[i]!)) { items.push(lines[i]!.replace(/^\s*[-*]\s+/, "")); i++; }
			blocks.push(<ul key={key++} className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-muted">{items.map((it, j) => <li key={j}>{inline(it)}</li>)}</ul>);
			continue;
		}
		if (!line.trim()) { i++; continue; }
		const buf: string[] = [line.trim()];
		i++;
		while (i < lines.length && lines[i]!.trim() && !/^```/.test(lines[i]!) && !/^(#{1,3})\s+/.test(lines[i]!) && !/^\s*[-*]\s+/.test(lines[i]!)) { buf.push(lines[i]!.trim()); i++; }
		flushPara(buf);
	}
	return <div className="max-w-none">{blocks}</div>;
}

function inline(text: string): ReactNode[] {
	const out: ReactNode[] = [];
	const re = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
	let last = 0, m: RegExpExecArray | null, k = 0;
	while ((m = re.exec(text))) {
		if (m.index > last) out.push(text.slice(last, m.index));
		if (m[1] !== undefined) out.push(<code key={k++} className="rounded bg-bg px-1 py-0.5 text-[12px] text-fg">{m[1]}</code>);
		else if (m[2] !== undefined) {
			const href = m[3]!;
			const ext = /^https?:/i.test(href);
			out.push(ext
				? <a key={k++} href={href} target="_blank" rel="noopener" className="text-accent underline decoration-line-strong underline-offset-2 hover:text-fg">{m[2]}</a>
				: <span key={k++} className="text-fg">{m[2]}</span>);
		} else if (m[4] !== undefined) out.push(<strong key={k++} className="font-medium text-fg">{m[4]}</strong>);
		last = m.index + m[0].length;
	}
	if (last < text.length) out.push(text.slice(last));
	return out;
}
