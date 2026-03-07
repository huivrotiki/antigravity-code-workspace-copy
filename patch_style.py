import re

with open('temp_style.txt', 'r') as f:
    new_style = f.read()

with open('index.html', 'r') as f:
    content = f.read()

# Replace <style> to </style> block
patched = re.sub(r'<style>.*?</style>', new_style, content, flags=re.DOTALL)

with open('index.html', 'w') as f:
    f.write(patched)
