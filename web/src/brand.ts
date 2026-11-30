// SPDX-License-Identifier: MIT
// Copyright (C) 2026 Pooya Parsa <pooya@pi0.io>
// The devOS mark: "devOS" pixelated from Liberation Sans Bold, one source for
// both places it draws. Each row is one line of pixels ("#" filled), paired
// into half-block cells by markRows(): the top pixel's row colour over the
// bottom's, the mark's red from bright at the top to deep at the bottom
// (components/DevOsAscii.tsx draws it in the welcome and About; boot.ts draws
// it beside the boot summary).
export const WORD_MARK: readonly string[] = [
	".....##....................####......####..",
	".....##..................#######...#######.",
	"..#..##....##...#.......###....##..##....#.",
	"#######..#####..##...##.##.....##..###.....",
	"##..###.##...##.##...#..##......##..#####..",
	"##...##.#######..#..##..##......##....#####",
	"##...##.###......##.##..##.....##........##",
	"##..###.##.......####...###....##..##....##",
	"#######..##.##....###....#######...########",
	".###.#....###.....##.......####......####.."
];
export const MARK_GRADIENT: readonly string[] = ["#ff5a5a", "#f05252", "#e14949", "#d34141", "#c43838", "#b53030", "#a62727", "#981f1f", "#891616", "#7a0e0e"];
/** The tagline under the mark. */
export const TAGLINE = "browser-native linux";

/** The mark as half-block cells: one array of [character, colour] rows. */
export function markRows(): Array<Array<[ch: string, color: string]>> {
	const rows: Array<Array<[string, string]>> = [];
	for (let y = 0; y < WORD_MARK.length; y += 2) {
		const a = WORD_MARK[y]!, b = WORD_MARK[y + 1]!;
		const row: Array<[string, string]> = [];
		for (let x = 0; x < a.length; x++) {
			const t = a[x] === "#", d = b[x] === "#";
			row.push([t && d ? "█" : t ? "▀" : d ? "▄" : " ", MARK_GRADIENT[t ? y : y + 1]!]);
		}
		rows.push(row);
	}
	return rows;
}
