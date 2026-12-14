"""Writes the script of one of the site's recordings from a tape of the main
repository (its docs/demo/), for VHS to record.

Usage: python3 tools/record.py TAPE NAME VARIANT OUTDIR

  TAPE     a tape of the main repository, such as docs/demo/demo.tape
  NAME     the recording's name: tour, erd, edit, dashboard, chart, explain,
           files, mongodb
  VARIANT  c: the site's charcoal terminal colours, the app's own defaults
              (what the site shows)
           b: c, with amber set in tablecli's [colors]
           a: the tape as it is
  OUTDIR   where NAME-VARIANT.tape is written, and where VHS writes the
           recording, NAME-VARIANT.mp4

Then, from the main repository's root, with the `tablecli` to show on PATH:

  COLORTERM=truecolor vhs OUTDIR/NAME-VARIANT.tape
  ffmpeg -i OUTDIR/NAME-VARIANT.mp4 -an -c:v libx264 -preset slow -crf 27 \
      -pix_fmt yuv420p -movflags +faststart assets/NAME.mp4

(`tour` is served as assets/demo.mp4.) The still frame beside each recording
is one of its frames: ffmpeg -ss SECONDS -i assets/NAME.mp4 -frames:v 1
assets/NAME.jpg.
"""
import re, sys
tape, name, variant, out = sys.argv[1:5]
t = open(tape).read()
t = re.sub(r'^Output \S+$', f'Output "{out}/{name}-{variant}.mp4"', t, flags=re.M)
theme = '{"name":"tablecli","black":"#17191c","red":"#e0707a","green":"#9ec07c","yellow":"#f5b83d","blue":"#7fa6cc","magenta":"#c7a0d8","cyan":"#8cc4c0","white":"#d6d9de","brightBlack":"#6f7580","brightRed":"#e0707a","brightGreen":"#9ec07c","brightYellow":"#f5b83d","brightBlue":"#7fa6cc","brightMagenta":"#c7a0d8","brightCyan":"#8cc4c0","brightWhite":"#ffffff","background":"#17191c","foreground":"#d6d9de","selection":"#3b4048","cursor":"#f5b83d"}'
if variant in ("b", "c"):
    assert t.count('Set Theme "Catppuccin Mocha"') == 1
    t = t.replace('Set Theme "Catppuccin Mocha"', "Set Theme " + theme)
if variant == "b":
    setup = '''Type 'printf "[colors]\\nborder_focused = \\"#f5b83d\\"\\naccent = \\"#f5b83d\\"\\nkey = \\"#f5b83d\\"\\ntop_bar_title = \\"#f5b83d\\"\\ntab_active = \\"#1b1508 on #f5b83d\\"\\nbadge_normal = \\"#1b1508 on #f5b83d\\"\\n" > "$TABLECLI_CONFIG_DIR/settings.toml"'
Enter
'''
    m = re.search(r"^Type 'export TABLECLI_CONFIG_DIR[^\n]*\nEnter\n", t, flags=re.M)
    assert m
    t = t[:m.end()] + setup + t[m.end():]
open(f"{out}/{name}-{variant}.tape", "w").write(t)
