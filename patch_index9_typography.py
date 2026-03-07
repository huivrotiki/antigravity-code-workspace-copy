import re

with open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Typography in index_9.html:
# .hero h1 { font-family:var(--sans);font-size:clamp(28px,7vw,80px);font-weight:800;letter-spacing:clamp(8px,2vw,16px);text-transform:uppercase;opacity:0;animation:fadeUp 1.4s cubic-bezier(.4,0,.2,1) .6s forwards }
# .hero p { font-family:var(--serif);font-size:clamp(13px,1.8vw,18px);font-weight:300;font-style:italic;color:var(--muted);margin-top:16px;letter-spacing:4px;opacity:0;animation:fadeUp 1.2s ease 1.1s forwards }

# Replacement of hero styles in index.html
hero_h1_pattern = r'\.hero h1\s*\{[^}]*\}'
hero_p_pattern = r'\.hero \.sub\s*\{[^}]*\}'
hero_mobile_fix_pattern = r'/\* ── Hero title mobile fix ── \*/.*?/\* ── Neverland-style scroll reveal ── \*/'

# Let's remove the weird mobile fixes and replace the hero text rules
new_hero_rules = """
.hero h1{font-family:var(--sans);font-size:clamp(28px,7vw,80px);font-weight:800;
  letter-spacing:clamp(8px,2vw,16px);text-transform:uppercase;
  opacity:0;animation:fadeUp 1.4s cubic-bezier(.4,0,.2,1) .6s forwards}
.hero .sub{font-family:var(--serif);font-size:clamp(13px,1.8vw,18px);font-weight:300;
  font-style:italic;color:var(--muted);margin-top:16px;letter-spacing:4px;
  opacity:0;animation:fadeUp 1.2s ease 1.1s forwards}
@keyframes fadeUp{to{opacity:1;transform:translateY(0)}}
.hero h1,.hero .sub{transform:translateY(30px)}
"""

text = re.sub(r'\.hero h1\s*\{[^}]*\}', '', text)
text = re.sub(r'\.hero \.sub\s*\{[^}]*\}', '', text)
text = re.sub(r'@keyframes heroIn\s*\{[^}]*\}', '', text)
text = re.sub(r'/\* ── Hero title mobile fix ── \*/.*?/\* ── Neverland-style scroll reveal ── \*/', '/* ── Neverland-style scroll reveal ── */', text, flags=re.DOTALL)
text = re.sub(r'\.hero-line\s*\{.*?(?=opacity:0;).*?\}', r'.hero-line{width:1px;height:60px;position:absolute;bottom:50px;background:linear-gradient(var(--muted),transparent);opacity:0;animation:fadeUp 1s ease 1.6s forwards}', text, flags=re.DOTALL)
text = re.sub(r'\.hero \{.*?(?=z-index).*?\}', r'.hero{height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;z-index:1}', text, flags=re.DOTALL)

# Insert the new rules before the hero-line rule
text = re.sub(r'\.hero-line', new_hero_rules + r'.hero-line', text, count=1)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(text)

