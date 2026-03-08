import re

# Read index.html
with open('index.html', 'r', encoding='utf-8') as f:
    idx_content = f.read()

# Read index_9.html
with open('index_9.html', 'r', encoding='utf-8') as f:
    idx9_content = f.read()

# Extract the style block from index_9
match9 = re.search(r'<style>(.*?)</style>', idx9_content, re.DOTALL)
style9 = match9.group(1)

# Extract diagonal scroll specific CSS from index.html
# This is mainly the sections for .h-track overrides and .ns-reveal
# I'll just keep the whole block we saw from the view_file starting at .h-track
override_match = re.search(r'(\/\* Staggered diagonal placement inspired by the reference \*\/.*?)<\/style>', idx_content, re.DOTALL)
if override_match:
    style_overrides = override_match.group(1)
else:
    print("Could not find overrides in index.html!")
    style_overrides = ""

# Find neon-bg rules in index.html as well 
neon_bg_rule = ""
match_neon = re.search(r'#neon-bg\s*\{[^\}]+\}', idx_content)
if match_neon:
    neon_bg_rule = match_neon.group(0)
    
g_dark_rule = ""
match_gdark = re.search(r'\.g-dark\s*\{[^\}]+\}', idx_content)
if match_gdark:
    g_dark_rule = match_gdark.group(0)

g_grain_rule = ""
match_ggrain = re.search(r'(\/\* ── Global film grain.*?)#neon-bg', idx_content, re.DOTALL)
if match_ggrain:
    g_grain_rule = match_ggrain.group(1)

# Now what about .ns-reveal definitions from the earlier style sections?
# .ns-reveal has a few rules for reveal states
ns_reveal_rules = """
/* ── Neverland-style scroll reveal ── */
.ns-reveal{
  opacity:1;
  filter:blur(0);
}
.ns-reveal.in{
  opacity:1;
  filter:blur(0);
}
.sec-label.rv,.about.rv,.contact .rv{opacity:1;transform:none}

/* ── Asymmetric scroll motion ── */
.ns-reveal[data-side="left"]{--sx:-34px;--sr:-2.4deg}
.ns-reveal[data-side="right"]{--sx:34px;--sr:2.4deg}
.ns-reveal[data-side="center"]{--sx:0px;--sr:0deg}
.ns-reveal{
  --scrollY:0px;
  --scrollX:0px;
  --scrollR:0deg;
}
.ns-reveal{
  transform:translate3d(calc(var(--sx,0px) + var(--scrollX)), calc(56px + var(--scrollY)), 0) rotate(var(--scrollR)) scale(.985);
}
.ns-reveal.in{
  transform:translate3d(var(--scrollX,0px), var(--scrollY,0px), 0) scale(1);
}
"""

combined_style = style9 + "\n\n" + neon_bg_rule + "\n\n" + g_dark_rule + "\n\n/* Grain */\n.g-grain { position: fixed; inset: 0; z-index: 9990; pointer-events: none; opacity: 0.15; background-image: url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\"); background-size: 200px; }\n" + "\n\n" + ns_reveal_rules + "\n\n" + style_overrides

# Replace the giant style block in index.html
new_content = re.sub(r'<style>.*?</style>', f'<style>\n{combined_style}\n</style>', idx_content, flags=re.DOTALL)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)
    
print("Successfully synced CSS.")
