import re
import base64
import os

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

os.makedirs('assets', exist_ok=True)

# Find all data images
pattern = re.compile(r'src="(data:image/([a-zA-Z]+);base64,([^"]+))"')
matches = pattern.finditer(content)

new_content = content
img_count = 0

for match in matches:
    full_src = match.group(1)
    img_ext = match.group(2)
    b64_data = match.group(3)
    
    img_count += 1
    # Check if it's the very small noise svg
    if len(b64_data) < 1000:
        continue
        
    filename = f'assets/img_{img_count}.{img_ext}'
    
    with open(filename, 'wb') as img_f:
        img_f.write(base64.b64decode(b64_data))
        
    new_content = new_content.replace(full_src, filename)

with open('index_clean.html', 'w', encoding='utf-8') as f:
    f.write(new_content)
    
print(f"Extracted {img_count} images.")
