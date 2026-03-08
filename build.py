import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract CSS
style_match = re.search(r'<style>(.*?)</style>', content, re.DOTALL)
if style_match:
    css_content = style_match.group(1)
    
    # Fix empty rulesets
    css_content = re.sub(r'\.[a-zA-Z0-9_-]+\s*{\s*}', '', css_content)
    
    with open('styles.css', 'w', encoding='utf-8') as f:
        f.write(css_content.strip())
        
    content = content[:style_match.start()] + '<link rel="stylesheet" href="styles.css">' + content[style_match.end():]

# Extract JS
script_matches = list(re.finditer(r'<script>(.*?)</script>', content, re.DOTALL))
js_content = ""
for match in script_matches:
    # Only grab scripts that don't look like JSON or template data if multiple, but here they are all logic
    js_content += match.group(1) + "\n\n"

if js_content:
    with open('main.js', 'w', encoding='utf-8') as f:
        f.write(js_content.strip())

    # Remove inline scripts
    offset = 0
    for match in script_matches:
        start = match.start() - offset
        end = match.end() - offset
        content = content[:start] + content[end:]
        offset += (end - start)
        
    # Insert script tag before closing body
    content = content.replace('</body>', '<script src="main.js"></script>\n</body>')

# Clean up index.html inline JS/CSS and add charset
content = content.replace('<meta charset="UTF-8">', '<meta charset="utf-8">')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Build script executed.")
