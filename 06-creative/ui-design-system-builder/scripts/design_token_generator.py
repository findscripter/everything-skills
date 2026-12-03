#!/usr/bin/env python3
"""Generate local design-token proposals; never fetch fonts or change a project.

MIT derivative of alirezarezvani/claude-skills' design_token_generator.py.
See ../RESOURCES.md and ../UPSTREAM-LICENSE.txt for source and modifications.
"""

import argparse
import colorsys
import json
import re


def rgb(color):
    if not isinstance(color, str) or not re.fullmatch(r"#[0-9a-fA-F]{6}", color):
        raise ValueError("brand_color must be a six-digit hex color, for example #0066CC")
    return tuple(int(color[index:index + 2], 16) for index in (1, 3, 5))


def hex_color(channels):
    return "#" + "".join(f"{round(channel):02x}" for channel in channels)


def luminance(color):
    def linear(channel):
        value = channel / 255
        return value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4
    red, green, blue = map(linear, rgb(color))
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue


def contrast(background):
    light = luminance(background)
    choices = [("#000000", (light + 0.05) / 0.05), ("#ffffff", 1.05 / (light + 0.05))]
    foreground, ratio = max(choices, key=lambda item: item[1])
    return {"base": background, "contrast": foreground, "contrast_ratio": round(ratio, 3)}


def color_scale(color):
    channels = rgb(color)
    scale = {"DEFAULT": color.lower(), "500": color.lower()}
    for step, amount in [(50, 0.95), (100, 0.90), (200, 0.75), (300, 0.55), (400, 0.30)]:
        scale[str(step)] = hex_color(channel + (255 - channel) * amount for channel in channels)
    for step, amount in [(600, 0.15), (700, 0.30), (800, 0.50), (900, 0.70)]:
        scale[str(step)] = hex_color(channel * (1 - amount) for channel in channels)
    return scale


def generate(brand_color, style):
    brand = hex_color(rgb(brand_color))
    if style not in {"modern", "classic", "playful"}:
        raise ValueError("Unknown design style")
    hue, saturation, value = colorsys.rgb_to_hsv(*(channel / 255 for channel in rgb(brand)))
    secondary = hex_color(channel * 255 for channel in colorsys.hsv_to_rgb((hue + 0.5) % 1, saturation, value))
    fonts = {"modern": "Inter, system-ui, sans-serif", "classic": "Helvetica, Arial, sans-serif", "playful": "Poppins, system-ui, sans-serif"}
    radius = {"modern": 8, "classic": 4, "playful": 16}[style]
    return {
        "meta": {"version": "1.0.0", "style": style, "brand_color": brand, "status": "design-proposal"},
        "colors": {
            "primary": color_scale(brand), "secondary": color_scale(secondary), "neutral": color_scale("#6b7280"),
            "primary_text": contrast(brand),
            "semantic": {name: contrast(color) for name, color in {"success": "#10b981", "warning": "#f59e0b", "error": "#ef4444", "info": "#3b82f6"}.items()},
            "surface": {"background": "#ffffff", "foreground": "#111827", "card": "#ffffff", "overlay": "rgba(0, 0, 0, 0.5)", "divider": "#e5e7eb"},
        },
        "typography": {
            "fontFamily": {"sans": fonts[style], "serif": "Georgia, serif", "mono": "ui-monospace, monospace"},
            "fontSize": {name: f"{round(16 * 1.25 ** (index - 2))}px" for index, name in enumerate(["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"])},
            "fontWeight": {"normal": 400, "medium": 500, "semibold": 600, "bold": 700},
            "lineHeight": {"tight": 1.25, "normal": 1.5, "relaxed": 1.625},
            "letterSpacing": {"tight": "-0.025em", "normal": "0", "wide": "0.025em"},
        },
        "spacing": {str(multiplier): f"{int(8 * multiplier)}px" for multiplier in [0, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64]},
        "sizing": {"container": {"sm": "640px", "md": "768px", "lg": "1024px", "xl": "1280px"}, "control": {"minTarget": "44px", "height": "44px", "paddingX": "16px"}, "icon": {"sm": "16px", "md": "20px", "lg": "24px"}},
        "borders": {"radius": {"none": "0", "sm": f"{radius / 2:g}px", "DEFAULT": f"{radius}px", "lg": f"{radius * 2}px", "full": "9999px"}, "width": {"none": "0", "thin": "1px", "medium": "2px"}},
        "shadows": {"none": "none", "sm": "0 1px 2px rgb(0 0 0 / 0.10)", "md": "0 4px 8px rgb(0 0 0 / 0.15)", "lg": "0 12px 24px rgb(0 0 0 / 0.20)"},
        "animation": {"duration": {"instant": "0ms", "fast": "150ms", "normal": "250ms", "slow": "350ms"}, "easing": {"linear": "linear", "inOut": "ease-in-out"}},
        "breakpoints": {"xs": "480px", "sm": "640px", "md": "768px", "lg": "1024px", "xl": "1280px", "2xl": "1536px"},
        "z-index": {"base": 0, "dropdown": 1000, "sticky": 1020, "overlay": 1030, "modal": 1040, "popover": 1050, "tooltip": 1060},
    }


def flatten(value, parts=()):
    for key, child in value.items():
        names = (*parts, key.replace(".", "-"))
        if isinstance(child, dict):
            yield from flatten(child, names)
        else:
            yield "-".join(names), child


def export(tokens, output_format):
    if output_format == "json":
        return json.dumps(tokens, indent=2)
    if output_format == "summary":
        return f"Brand: {tokens['meta']['brand_color']}\nStyle: {tokens['meta']['style']}\nToken categories: {', '.join(key for key in tokens if key != 'meta')}\nContrast ratios cover the named solid-color pairs only."
    rows = list(flatten({key: value for key, value in tokens.items() if key != "meta"}))
    if output_format == "css":
        return ":root {\n" + "\n".join(f"  --{name}: {value};" for name, value in rows) + "\n}"
    if output_format == "scss":
        return "\n".join(f"${name}: {value};" for name, value in rows)
    raise ValueError("Unknown export format")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("brand_color", nargs="?", default="#0066CC")
    parser.add_argument("--style", choices=["modern", "classic", "playful"], default="modern")
    parser.add_argument("--format", choices=["json", "css", "scss", "summary"], default="json")
    args = parser.parse_args()
    try:
        result = export(generate(args.brand_color, args.style), args.format)
    except ValueError as error:
        parser.error(str(error))
    print(result)


if __name__ == "__main__":
    main()
