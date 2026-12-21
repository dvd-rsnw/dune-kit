"""Render a GIF of Claude Code in a terminal with the Dune kit's spinner.

A recreation, not a screen capture: Claude Code's layout drawn on a fixed
character grid in the Arrakis Night theme's colours, with phrases taken from
hooks/lexicon.ts. Needs Pillow and macOS's Menlo and Apple Symbols fonts.

    python3 docs/make-spinner-gif.py docs/dune-spinner.gif
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

# Arrakis Night (themes/arrakis-night.json)
BG = "#18110b"
TEXT = "#f2e4cc"
CLAUDE = "#e07a2e"
SHIMMER = "#f5a65b"
INACTIVE = "#a08a6a"
SUBTLE = "#5c4a36"
BORDER = "#8a6a45"
USER_BG = "#2a1f15"
SUCCESS = "#93b25e"
TITLE_BG = "#221810"

SIZE = 16
MENLO = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", SIZE, index=0)
MENLO_BOLD = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", SIZE, index=1)
SYMBOLS = ImageFont.truetype("/System/Library/Fonts/Apple Symbols.ttf", SIZE + 2)

CW = round(MENLO.getlength("M"))
LH = 22
COLS, ROWS = 84, 21
PAD_X, PAD_Y, TITLE_H = 18, 14, 30
W = COLS * CW + 2 * PAD_X
H = TITLE_H + ROWS * LH + 2 * PAD_Y

GLYPHS = ["·", "✢", "✳", "✶", "✻", "✽", "✻", "✶", "✳", "✢"]

TURNS = [
    {
        "prompt": "add a test for the tip rotation",
        "spinner": "Folding space",
        "tool": ("Read", "hooks/register.ts"),
        "result": "Read 74 lines",
        "answer": "Added hooks/tip.test.ts: with tips on, every other tip is a Dune one.",
        "done": "Folded space",
        "secs": 8,
    },
    {
        "prompt": "why is the build slow?",
        "spinner": "Facing the gom jabbar",
        "tool": ("Bash", "npm run build -- --profile"),
        "result": "typecheck 9.8s · typecheck 9.6s · bundle 1.1s",
        "answer": "The type check ran twice. I removed the second run: builds take 11s now.",
        "done": "Recited the Litany",
        "secs": 14,
    },
    {
        "prompt": "run the tests",
        "spinner": "Riding Shai-Hulud",
        "tool": ("Bash", "claude plugin test ."),
        "result": "11 pass · 0 fail",
        "answer": "All 11 tests pass.",
        "done": "Crossed the Deep Desert",
        "secs": 5,
    },
]


def seg(text, fg=TEXT, bold=False):
    return (text, fg, bold)


class Screen:
    def __init__(self):
        self.transcript = []  # list of (segments, row_bg)
        self.input = ""
        self.cursor = True
        self.spinner = None  # (glyph, phrase, shimmer_pos, secs)

    def draw(self):
        img = Image.new("RGB", (W, H), BG)
        d = ImageDraw.Draw(img)
        # Title bar
        d.rectangle([0, 0, W, TITLE_H], fill=TITLE_BG)
        for i, c in enumerate(["#e3593f", "#e3b341", "#93b25e"]):
            cx, cy, r = 20 + i * 20, TITLE_H // 2, 6
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c)
        title = "dune-kit — claude"
        tw = MENLO.getlength(title)
        d.text(((W - tw) / 2, 7), title, font=MENLO, fill=INACTIVE)

        rows = []
        # Bottom: prompt box and hint
        box_w = COLS - 2
        # The box's border is drawn as one rounded rectangle below: box
        # characters don't fill the line height, so their corners don't join.
        prompt_rows = [
            [],
            [seg("  "), seg("> ", TEXT), seg(self.input, TEXT), ("CURSOR", None, False) if self.cursor else seg(" ")],
            [],
            [seg("  ? for shortcuts", SUBTLE)],
        ]
        spinner_rows = []
        if self.spinner:
            glyph, phrase, pos, secs = self.spinner
            word = phrase + "…"
            parts = [seg(glyph + " ", CLAUDE)]
            for i, ch in enumerate(word):
                parts.append(seg(ch, SHIMMER if abs(i - pos) <= 1 else CLAUDE))
            parts.append(seg(f" ({secs}s · esc to interrupt)", INACTIVE))
            spinner_rows = [parts, []]
        room = ROWS - len(prompt_rows) - len(spinner_rows)
        shown = self.transcript[-room:] if len(self.transcript) > room else self.transcript
        top_pad = room - len(shown)
        rows = [([], None)] * 0 + [(r, bg) for r, bg in shown] + [([], None)] * top_pad
        rows += [(r, None) for r in spinner_rows] + [(r, None) for r in prompt_rows]

        y = TITLE_H + PAD_Y
        for parts, row_bg in rows:
            if row_bg:
                d.rectangle([PAD_X - 6, y, W - PAD_X + 6, y + LH - 1], fill=row_bg)
            x = PAD_X
            for text, fg, bold in parts:
                if text == "CURSOR":
                    d.rectangle([x, y + 3, x + CW - 1, y + LH - 3], fill=TEXT)
                    x += CW
                    continue
                for ch in text:
                    if ch == "●":
                        r = 4
                        cx, cy = x + CW / 2, y + LH / 2
                        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fg)
                    elif ch == "⎿":
                        d.text((x, y + 1), ch, font=SYMBOLS, fill=fg)
                    elif ch != " ":
                        d.text((x, y + 2), ch, font=MENLO_BOLD if bold else MENLO, fill=fg)
                    x += CW
            y += LH
        # Prompt box: from the middle of its top row to the middle of its bottom row.
        box_top = TITLE_H + PAD_Y + (ROWS - len(prompt_rows)) * LH + LH // 2
        box_bottom = box_top + 2 * LH
        d.rounded_rectangle([PAD_X + CW // 2, box_top, PAD_X + (box_w - 0.5) * CW, box_bottom], radius=7, outline=BORDER, width=1)
        return img


def build(out):
    sc = Screen()
    frames, durations = [], []

    def snap(ms):
        frames.append(sc.draw())
        durations.append(ms)

    snap(700)
    for t, turn in enumerate(TURNS):
        # Type the prompt
        text = turn["prompt"]
        for i in range(0, len(text), 2):
            sc.input = text[: i + 2]
            snap(55)
        snap(350)
        # Submit
        sc.input = ""
        sc.transcript.append(([seg("> " + text, TEXT)], USER_BG))
        sc.transcript.append(([], None))
        n = 34
        tool_at, result_at = 10, 20
        tool_name, tool_arg = turn["tool"]
        for i in range(n):
            if i == tool_at:
                sc.transcript.append(([seg("● ", SUBTLE), seg(tool_name, TEXT, True), seg(f"({tool_arg})", TEXT)], None))
            if i == result_at:
                sc.transcript[-1] = ([seg("● ", SUCCESS), seg(tool_name, TEXT, True), seg(f"({tool_arg})", TEXT)], None)
                sc.transcript.append(([seg("  ⎿  ", INACTIVE), seg(turn["result"], INACTIVE)], None))
                sc.transcript.append(([], None))
            secs = 1 + round(i * (turn["secs"] - 1) / (n - 1))
            pos = (i % (len(turn["spinner"]) + 8)) - 2
            sc.spinner = (GLYPHS[i % len(GLYPHS)], turn["spinner"], pos, secs)
            snap(100)
        sc.spinner = None
        sc.transcript.append(([seg("● ", TEXT), seg(turn["answer"], TEXT)], None))
        sc.transcript.append(([], None))
        sc.transcript.append(([seg(f"✻ {turn['done']} for {turn['secs']}s", INACTIVE)], None))
        sc.transcript.append(([], None))
        snap(2200 if t < len(TURNS) - 1 else 3200)

    # One palette for every frame, so colours don't shift between frames.
    sample = Image.new("RGB", (W, H * 3))
    for k, f in enumerate([frames[len(frames) // 4], frames[len(frames) // 2], frames[-1]]):
        sample.paste(f, (0, H * k))
    pal = sample.quantize(colors=96, method=Image.Quantize.MEDIANCUT)
    pframes = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
    pframes[0].save(out, save_all=True, append_images=pframes[1:], duration=durations, loop=0, optimize=True, disposal=1)
    return len(frames), sum(durations)


if __name__ == "__main__":
    out = Path(sys.argv[1])
    n, ms = build(out)
    print(f"{out}: {n} frames, {ms / 1000:.1f}s, {out.stat().st_size // 1024} KiB, {W}x{H}")
