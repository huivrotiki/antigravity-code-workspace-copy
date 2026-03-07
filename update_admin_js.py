import re

html_file_path = "index.html"

with open(html_file_path, 'r', encoding='utf-8') as f:
    html_content = f.read()

# Replace the placeholder comments and logic for the Admin Panel
admin_js = """
// Admin logic basic binding
const adm = document.getElementById('adm');
const loader = document.getElementById('loader');

// Add a secret key combo to open admin (e.g., 'a' + 'd' + 'm')
let keys = '';
document.addEventListener('keydown', (e) => {
  keys += e.key.toLowerCase();
  keys = keys.slice(-3);
  if(keys === 'adm') {
    adm.classList.add('open');
  }
});

document.getElementById('admX').addEventListener('click', () => {
  adm.classList.remove('open');
});

// Settings Save Simulation
document.getElementById('sSv').addEventListener('click', () => {
  const t = document.getElementById('toast');
  t.innerHTML = 'Settings saved';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
});
"""

# Find the end of data section and insert our logic
target_marker = "document.addEventListener('DOMContentLoaded', () => {"
parts = html_content.split(target_marker)

if len(parts) >= 2:
    new_html = parts[0] + "\n" + admin_js + "\n" + target_marker + parts[1]
    
    with open(html_file_path, 'w', encoding='utf-8') as f:
        f.write(new_html)
    print("Successfully injected Admin JS logic.")
else:
    print("Could not find the target injection point for admin JS.")

