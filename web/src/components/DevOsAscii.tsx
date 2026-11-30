// SPDX-License-Identifier: MIT
// devOS ASCII mark (Proposal 3, temporary): the pixel wordmark from brand.ts,
// drawn in half blocks with its red gradient, and the tagline under it.
// boot.ts draws the same mark beside the boot summary.
import { markRows, TAGLINE } from "../brand.ts";

export function DevOsAscii({ className = "" }: { className?: string }) {
	const rows = markRows();
	return (
		<pre aria-hidden="true" className={`overflow-x-auto font-mono text-[11px] leading-[1.2] select-none ${className}`}>
			{rows.map((cells, i) => (
				<span key={i}>
					{cells.map(([ch, color], j) => <span key={j} style={{ color }}>{ch}</span>)}
					{"\n"}
				</span>
			))}
			<span style={{ color: "var(--color-muted)" }}>{TAGLINE}</span>
		</pre>
	);
}
