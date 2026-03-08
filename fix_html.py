import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix opacity for ns-reveal
content = content.replace('.ns-reveal{\n  opacity:0;\n  filter:blur(12px);\n}', '.ns-reveal{\n  opacity:1;\n  filter:blur(0px);\n}')

# Fix hardcoded DOM injected by browser save
content = re.sub(
    r'<body class="kapture-loaded">',
    r'<body class="">',
    content
)

content = re.sub(
    r'<div id="neon-bg"><canvas.*?</canvas></div>',
    r'<div id="neon-bg"></div>',
    content,
    flags=re.DOTALL
)

content = re.sub(
    r'<div class="g-dark" id="gDark" style="opacity: 0;"></div>',
    r'<div class="g-dark" id="gDark"></div>',
    content
)

content = re.sub(
    r'<canvas id="fog" width="1920" height="1080"></canvas>',
    r'',
    content
)

content = re.sub(
    r'<div class="loader out" id="loader">',
    r'<div class="loader" id="loader">',
    content
)

content = re.sub(
    r'<div class="cur cur-d" id="cd"[^>]*></div>',
    r'<div class="cur cur-d" id="cd"></div>',
    content
)

content = re.sub(
    r'<div class="cur cur-r" id="cr"[^>]*></div>',
    r'<div class="cur cur-r" id="cr"></div>',
    content
)

# Fix nav hrefs
content = re.sub(
    r'href="http://localhost:8000/index_7_v9.html#([^"]*)"',
    r'href="#\1"',
    content
)
content = re.sub(
    r'href="http://localhost:8000/index_7_v9.html"',
    r'href="#"',
    content
)


# Fix three.js path if it's missing (I already used sed but let's make sure)
content = content.replace('./cyberbabyangll good diagonal scrolll _files/three.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed index.html")
