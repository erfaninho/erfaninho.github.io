"""Render a short walkthrough video for each portfolio project.

Each video is built from the project's own image and the facts in src/content.ts:
what it is, my role and stack, how it works (highlights), and what it enables.

Usage (from the project root):
    python tools/walkthrough-videos/render_walkthroughs.py
Requires: Pillow, and ffmpeg on PATH.
"""

import shutil
import subprocess
import sys
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

W, H, FPS = 1280, 720, 30
ROOT = Path(__file__).resolve().parents[2]
SAMPLES = ROOT / "public" / "project_samples"
OUT = ROOT / "public" / "videos"
FONT_REG = "C:/Windows/Fonts/arial.ttf"
FONT_BOLD = "C:/Windows/Fonts/arialbd.ttf"
BG_TOP, BG_BOTTOM = (20, 24, 32), (8, 9, 12)
FG = (240, 242, 245)
MUTED = (150, 158, 170)

PROJECTS = [
    {
        "slug": "motion-dynamics", "name": "Motion Dynamics", "category": "Analytics",
        "image": "web_report_sample.webp", "accent": (124, 242, 212),
        "summary": "C# and FastAPI services connected to a React analytics interface for sports-performance reports, interactive charts, and synchronized 3D movement.",
        "role": "Full-stack developer",
        "tags": ["C#", "FastAPI", "React", "Charts", "JSON Data"],
        "highlights": [
            "Worked across C# and FastAPI backend services and React reporting interfaces.",
            "Built dynamic charts, tooltips, and report interfaces for sports-performance data.",
            "Mapped API data to a synchronized 3D human body model with backend and data teams.",
        ],
        "flow": ["Sports performance data", "C# and FastAPI services", "JSON-driven reports and charts", "React interface with a synced 3D body model"],
        "outcome": "Made complex performance data easier to interpret and discuss.",
        "website": "Motion Dynamics",
    },
    {
        "slug": "teknik", "name": "Teknik", "category": "Mobile",
        "image": "teknik-serve-color.webp", "accent": (245, 196, 81),
        "summary": "Teknik, a Rally Form product, helps tennis players improve their serve through video analysis, phase-by-phase scores, coaching feedback, professional-player comparisons, and session history.",
        "role": "Mobile app and backend integration",
        "tags": ["React Native", "Expo", "TypeScript", "LoopBack 4", "React", "Vite", "TanStack Query"],
        "highlights": [
            "Built the React Native/Expo mobile app and integrated the AIMOCAP analysis service through a TypeScript/LoopBack 4 backend.",
            "Connected video uploads to phase-by-phase serve scores and coaching feedback.",
            "Developed professional-player comparisons and session history so players can review technique over time.",
        ],
        "flow": ["Player uploads a serve video", "AIMOCAP analysis service", "LoopBack 4 backend", "Expo app: scores, coaching and history"],
        "outcome": "Helps players review their serve, compare technique, and revisit earlier training sessions.",
        "website": "Rally Form",
    },
    {
        "slug": "rastaar", "name": "Rastaar", "category": "Platforms",
        "image": "rastaar-seller-workspace.webp", "accent": (183, 148, 246),
        "summary": "Python, Django, and FastAPI backend systems for an NFT marketplace and subscription commerce platform, with seller workflows, secure access, and AI image generation.",
        "role": "Python back-end developer",
        "tags": ["Python", "Django", "FastAPI", "MFA", "Stable Diffusion"],
        "highlights": [
            "Built Python, Django, and FastAPI modules for marketplace and subscription commerce workflows, including seller dashboards and order tracking.",
            "Implemented email and SMS multi-factor authentication for secure access.",
            "Integrated Stable Diffusion image-generation features into the platform.",
        ],
        "flow": ["Sellers and buyers use the platform", "Django and FastAPI modules", "Email and SMS MFA secures access", "Stable Diffusion image features"],
        "outcome": "Connected marketplace operations, subscription commerce, and AI features in one platform.",
        "website": "Rastaar",
    },
    {
        "slug": "e-commerce-platform", "name": "E-Commerce Platform", "category": "Commerce",
        "image": "ecommerce-concept.webp", "accent": (110, 231, 249),
        "summary": "A Django e-commerce system with product management, customer accounts, order tracking, PostgreSQL persistence, and secure payment integration.",
        "role": "Freelance full-stack developer",
        "tags": ["Django", "PostgreSQL", "Bootstrap", "Payments"],
        "highlights": [
            "Designed backend models and operational workflows for products, customers, and orders.",
            "Integrated secure payment flows and responsive customer-facing layouts.",
            "Built for maintainability so sales operations could be managed without developer support.",
        ],
        "flow": ["Products and customer accounts", "Django models and workflows", "Orders and secure payments", "PostgreSQL and responsive storefront"],
        "outcome": "Brought products, customer accounts, orders, and payments into one maintainable platform.",
        "website": None,
    },
    {
        "slug": "reservation-system", "name": "Reservation System", "category": "Automation",
        "image": "reservation-concept.webp", "accent": (249, 139, 160),
        "summary": "A web-based booking platform for Butterfly Nail Club using Django, REST APIs, Bootstrap, worker scheduling, and automated release jobs.",
        "role": "Freelance full-stack developer",
        "tags": ["Django", "REST APIs", "Bootstrap", "Automation"],
        "highlights": [
            "Modeled booking availability around workers, appointments, and service timing.",
            "Implemented cron-based release logic to keep availability accurate.",
            "Created a practical interface for day-to-day booking operations.",
        ],
        "flow": ["Workers, services and timing", "Availability model", "REST APIs and cron release jobs", "Booking interface for daily use"],
        "outcome": "Simplified worker scheduling and the day-to-day booking workflow.",
        "website": None,
    },
    {
        "slug": "medical-data-dapp", "name": "Medical Data DApp", "category": "Research",
        "image": "medical-dapp-concept.webp", "accent": (138, 180, 255),
        "summary": "A blockchain thesis project for secure medical IoT data transfer using Ethereum and decentralized application patterns.",
        "role": "Research, protocol design, and implementation",
        "tags": ["Blockchain", "Ethereum", "DApp", "Data Privacy"],
        "highlights": [
            "Designed a decentralized approach for sensitive medical IoT data transfer.",
            "Focused on secure data handling, integrity, and real-world healthcare constraints.",
            "Connected electrical engineering research with practical blockchain architecture.",
        ],
        "flow": ["Sensitive medical IoT data", "Ethereum DApp", "Secure transfer and integrity checks", "Healthcare-ready architecture"],
        "outcome": "Explored privacy, integrity, and scalability for healthcare communication.",
        "website": None,
    },
]


@lru_cache(None)
def font(size, bold=False):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, size)


def clamp(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def ease_out(x):
    x = clamp(x)
    return 1 - (1 - x) ** 3


def fade(t, dur, inn=0.4, out=0.4):
    return clamp(min(t / inn, (dur - t) / out, 1.0))


def wrap(text, fnt, width):
    lines, cur = [], ""
    for word in text.split():
        trial = (cur + " " + word).strip()
        if fnt.getlength(trial) <= width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def put_text(base, x, y, lines, fnt, color, alpha=1.0, gap=1.25):
    if alpha <= 0.01 or not lines:
        return
    lh = int(fnt.size * gap)
    w = int(max(fnt.getlength(line) for line in lines)) + 8
    h = lh * len(lines) + 8
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for i, line in enumerate(lines):
        draw.text((0, i * lh), line, font=fnt, fill=(*color, 255))
    if alpha < 1:
        layer.putalpha(layer.getchannel("A").point(lambda v: int(v * alpha)))
    base.alpha_composite(layer, (int(x), int(y)))


def box(base, x, y, w, h, color, alpha=1.0, radius=0, outline=None):
    if w < 1 or h < 1:
        return
    layer = Image.new("RGBA", (int(w), int(h)), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    draw.rounded_rectangle((0, 0, int(w) - 1, int(h) - 1), radius=radius,
                           fill=(*color, int(255 * alpha)),
                           outline=(*outline, int(255 * alpha)) if outline else None, width=2)
    base.alpha_composite(layer, (int(x), int(y)))


def make_background(accent):
    bg = Image.new("RGB", (W, H), BG_TOP)
    draw = ImageDraw.Draw(bg)
    for y in range(H):
        k = y / H
        draw.line([(0, y), (W, y)], fill=tuple(int(a + (b - a) * k) for a, b in zip(BG_TOP, BG_BOTTOM)))
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    ImageDraw.Draw(glow).ellipse((W * 0.5, -H * 0.5, W * 1.5, H * 0.6), fill=accent)
    glow = glow.filter(ImageFilter.GaussianBlur(140)).point(lambda v: int(v * 0.25))
    return ImageChops.add(bg, glow).convert("RGBA")


def make_photo_base(path):
    img = Image.open(path).convert("RGB")
    iw, ih = img.size
    s = max(W / iw, H / ih) * 1.12
    return img.resize((round(iw * s), round(ih * s)), Image.LANCZOS)


def make_photo_overlay():
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    top = H * 0.35
    for y in range(H):
        if y < top:
            continue
        a = int(235 * ((y - top) / (H - top)) ** 1.2)
        draw.line([(0, y), (W, y)], fill=(8, 9, 12, a))
    return layer


def zoom_frame(base, z):
    bw, bh = base.size
    cw, ch = int(bw / z), int(bh / z)
    left, top = (bw - cw) // 2, (bh - ch) // 2
    return base.crop((left, top, left + cw, top + ch)).resize((W, H), Image.LANCZOS)


def build_scenes(p, photo_base, overlay, accent):
    name_font = font(76, True)

    def intro(img, t, dur):
        # Opens on the project's large cover image, the same one shown at the top of its page.
        img.paste(zoom_frame(photo_base, 1.10 - 0.10 * (t / dur)), (0, 0))
        img.alpha_composite(overlay)
        f = fade(t, dur, 0.5, 0.4)
        pill_font = font(20, True)
        pill_w = pill_font.getlength(p["category"].upper()) + 40
        box(img, 80, 400, pill_w * f + 1, 36, accent, alpha=0.9 * f, radius=18)
        put_text(img, 100, 405, [p["category"].upper()], pill_font, (10, 12, 16), alpha=f)
        slide = (1 - ease_out(t / 0.9)) * 30
        put_text(img, 80, 452 + slide, [p["name"]], name_font, FG, alpha=ease_out(t / 0.8))
        box(img, 80, 576, 240 * ease_out((t - 0.5) / 0.8), 4, accent)
        put_text(img, 80, 600, wrap(p["role"], font(30), 1000), font(30), MUTED,
                 alpha=fade(t - 0.9, dur, 0.5, 0.4))

    def showcase(img, t, dur):
        img.paste(zoom_frame(photo_base, 1 + 0.10 * (t / dur)), (0, 0))
        img.alpha_composite(overlay)
        f = fade(t, dur, 0.5, 0.5)
        put_text(img, 80, 452, ["WHAT IT IS"], font(22, True), accent, alpha=f)
        put_text(img, 80, 488, wrap(p["summary"], font(30), 1040), font(30), FG,
                 alpha=fade(t - 0.4, dur, 0.5, 0.5))

    def role(img, t, dur):
        put_text(img, 80, 150, ["MY ROLE"], font(22, True), accent, alpha=fade(t, dur))
        put_text(img, 80, 184, wrap(p["role"], font(56, True), 1100), font(56, True), FG,
                 alpha=fade(t - 0.1, dur))
        put_text(img, 80, 380, ["BUILT WITH"], font(22, True), accent, alpha=fade(t - 0.5, dur))
        chip_font = font(24)
        x, y = 80, 428
        for i, tag in enumerate(p["tags"]):
            tw = chip_font.getlength(tag) + 40
            if x + tw > 1200:
                x, y = 80, y + 66
            appear = ease_out((t - 0.8 - i * 0.22) / 0.4)
            if appear > 0:
                box(img, x, y, tw, 52, (255, 255, 255), alpha=0.09 * appear, radius=26,
                    outline=accent)
                put_text(img, x + 20, y + 12, [tag], chip_font, FG, alpha=appear)
            x += tw + 14

    def highlight(index, text):
        def draw(img, t, dur):
            f = fade(t, dur, 0.4, 0.4)
            put_text(img, 80, 150, [f"HOW IT WORKS  {index + 1} / {len(p['highlights'])}"],
                     font(22, True), accent, alpha=f)
            put_text(img, 80, 470, [f"0{index + 1}"], font(150, True), accent, alpha=0.35 * f)
            slide = (1 - ease_out((t - 0.2) / 0.8)) * 24
            put_text(img, 80, 230 + slide, wrap(text, font(44, True), 1060), font(44, True), FG,
                     alpha=ease_out((t - 0.2) / 0.6) * f, gap=1.3)
        return draw

    def flow_slide(img, t, dur):
        put_text(img, 80, 150, ["HOW I BUILT IT  ·  THE FLOW"], font(22, True), accent, alpha=fade(t, dur))
        steps = p["flow"]
        box_w, gap, box_h, top = 240, 46, 190, 300
        total_w = len(steps) * box_w + (len(steps) - 1) * gap
        x = (W - total_w) // 2
        for i, step in enumerate(steps):
            appear = ease_out((t - 0.3 - i * 0.45) / 0.5)
            if appear > 0:
                box(img, x, top, box_w, box_h, (255, 255, 255), alpha=0.07 * appear, radius=18, outline=accent)
                put_text(img, x + 22, top + 22, [f"{i + 1:02d}"], font(22, True), accent, alpha=appear)
                put_text(img, x + 22, top + 62, wrap(step, font(26, True), box_w - 44), font(26, True), FG,
                         alpha=appear, gap=1.25)
            if i < len(steps) - 1:
                arrow_a = ease_out((t - 0.6 - i * 0.45) / 0.4)
                ax = x + box_w + 8
                ay = top + box_h // 2
                box(img, ax, ay - 2, (gap - 16) * arrow_a, 4, accent, alpha=arrow_a)
            x += box_w + gap

    def outcome(img, t, dur):
        put_text(img, 80, 200, ["WHAT IT ENABLES"], font(22, True), accent, alpha=fade(t, dur))
        put_text(img, 80, 236, wrap(p["outcome"], font(52, True), 1080), font(52, True), FG,
                 alpha=fade(t - 0.2, dur), gap=1.3)

    def outro(img, t, dur):
        put_text(img, 80, 230, ["THANKS FOR WATCHING"], font(22, True), accent, alpha=fade(t, dur))
        put_text(img, 80, 266, [p["name"]], name_font, FG, alpha=fade(t - 0.2, dur))
        if p["website"]:
            line = "Visit " + p["website"] + " online"
        else:
            line = "More projects and experience in the portfolio"
        put_text(img, 80, 380, [line], font(28), MUTED, alpha=fade(t - 0.5, dur))

    scenes = [
        (4.0, intro),
        (5.0, showcase),
        (5.0, role),
    ]
    for i, text in enumerate(p["highlights"]):
        scenes.append((4.5, highlight(i, text)))
    scenes += [(6.0, flow_slide), (4.0, outcome), (3.0, outro)]
    return scenes


def add_chrome(img, name, progress, accent):
    put_text(img, 60, 34, [("PROJECT WALKTHROUGH  ·  " + name).upper()], font(16, True), MUTED, alpha=0.9)
    box(img, 0, H - 6, W, 6, (255, 255, 255), alpha=0.08)
    box(img, 0, H - 6, W * clamp(progress), 6, accent)


def render(p, ffmpeg):
    accent = p["accent"]
    photo_path = SAMPLES / p["image"]
    photo_base = make_photo_base(photo_path)
    overlay = make_photo_overlay()
    background = make_background(accent)
    scenes = build_scenes(p, photo_base, overlay, accent)
    total = sum(d for d, _ in scenes)
    out_path = OUT / (p["slug"] + ".mp4")

    cmd = [
        ffmpeg, "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(out_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    elapsed = 0.0
    try:
        for dur, fn in scenes:
            frames = round(dur * FPS)
            for i in range(frames):
                t = i / FPS
                img = background.copy()
                fn(img, t, dur)
                add_chrome(img, p["name"], (elapsed + t) / total, accent)
                proc.stdin.write(img.convert("RGB").tobytes())
            elapsed += dur
    finally:
        proc.stdin.close()
        code = proc.wait()
    if code != 0:
        raise RuntimeError(f"ffmpeg failed for {p['slug']} (exit {code})")
    print(f"wrote {out_path} ({total:.1f}s)")


def main():
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        sys.exit("ffmpeg not found on PATH")
    OUT.mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[1:])
    for p in PROJECTS:
        if only and p["slug"] not in only:
            continue
        render(p, ffmpeg)


if __name__ == "__main__":
    main()
