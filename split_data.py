import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the start of the WORKS array
start_idx = content.find('const WORKS = [')
if start_idx != -1:
    # Find the end of it
    end_idx = content.find('];', start_idx)
    if end_idx != -1:
        works_data = content[start_idx:end_idx+2]
        
        with open('works_data.js', 'w', encoding='utf-8') as out_f:
            out_f.write(works_data)
            
        new_content = content[:start_idx] + '/* WORKS array moved to works_data.js */\n' + content[end_idx+2:]
        with open('index_lean.html', 'w', encoding='utf-8') as final_f:
            new_content = new_content.replace('<script>', '<script src="works_data.js"></script>\n  <script>')
            final_f.write(new_content)
        print("Success: extracted works_data.js and created index_lean.html")
    else:
        print("Could not find end of works array")
else:
    print("Could not find start of works array")
