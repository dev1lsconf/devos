// SPDX-License-Identifier: MIT
// devOS ASCII wordmark with red gradient shield (Proposal 3, temporary).
export function DevOsAscii({ className = "" }: { className?: string }) {
	const shield = ["#ff5a5a","#ff4646","#eb3737","#d22828","#b91e1e","#a01414","#870f0f","#6e0a0a"] as const;
	const text = "#cfcfcf";
	const lines: Array<Array<{ t: string; c: string }>> = [
		[{t:"      /\\        /\\        ",c:shield[0]!},{t:"____             ___  ____  ",c:text}],
		[{t:"     /  \\______/  \\      ",c:shield[0]!},{t:"|  _ \\  ___ _   _/ _ \\/ ___| ",c:text}],
		[{t:"    / /\\        /\\ \\     ",c:shield[1]!},{t:"| | | |/ _ \\ | | | | | \\___ \\ ",c:text}],
		[{t:"   | |  \\  /\\  /  | |    ",c:shield[2]!},{t:"| |_| |  __/ |_| | |_| |___) |",c:text}],
		[{t:"   | |   \\/  \\/   | |    ",c:shield[3]!},{t:"|____/ \\___|\\__, |\\___/|____/ ",c:text}],
		[{t:"    \\ \\    __    / /      ",c:shield[4]!},{t:"            |___/             ",c:text}],
		[{t:"     \\ \\__/  \\__/ /       ",c:shield[5]!},{t:"  browser-native linux        ",c:text}],
		[{t:"      \\__________/        ",c:shield[6]!},{t:"                              ",c:text}],
	];
	return (
		<pre aria-hidden="true" className={`overflow-x-auto font-mono text-[11px] leading-[1.2] select-none ${className}`}>
			{lines.map((parts, i) => (
				<span key={i}>
					{parts.map((p, j) => <span key={j} style={{ color: p.c }}>{p.t}</span>)}
					{i < lines.length - 1 ? "\n" : null}
				</span>
			))}
		</pre>
	);
}
