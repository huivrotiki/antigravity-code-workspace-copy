import re

with open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace <ul class="n-r">...</ul> with the new nav
nav_content = """<ul class="n-r">
      <li><a href="index.html">Main</a></li>
      <li><a href="series.html" target="_self">Series</a></li>
      <li><a href="#works">Works</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>"""

text = re.sub(r'<ul class="n-r">[\s\S]*?</ul>', nav_content, text)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(text)

