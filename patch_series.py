import re

with open('series.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Remove hero section
text = re.sub(r'<section class="hero">.*?</section>', '', text, flags=re.DOTALL)
# Remove about section
text = re.sub(r'<section class="about.*?.*?</section>', '', text, flags=re.DOTALL)
# Remove contact section
text = re.sub(r'<section class="contact.*?.*?</section>', '', text, flags=re.DOTALL)

# Add a little top padding to series section so it's not under the navbar
text = re.sub(r'<section class="series-section" id="works">', r'<section class="series-section" id="works" style="padding-top: 160px;">', text)

with open('series.html', 'w', encoding='utf-8') as f:
    f.write(text)

