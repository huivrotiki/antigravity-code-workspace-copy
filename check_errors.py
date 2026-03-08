from playwright.sync_api import sync_playwright

url = 'http://localhost:8080/index.html'
console_logs = []
page_errors = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 375, 'height': 812})

    def handle_console_message(msg):
        log = {"type": msg.type, "text": msg.text}
        console_logs.append(log)
        if "GPU stall" not in msg.text:
            print(f"Console: [{msg.type}] {msg.text}")

    def handle_page_error(err):
        page_errors.append(str(err))
        print(f"PAGE ERROR: {err}")

    page.on("console", handle_console_message)
    page.on("pageerror", handle_page_error)

    try:
        page.goto(url)
        page.wait_for_load_state('networkidle')
        
        # Check horizontal overflow
        overflow_check = page.evaluate('''() => {
            return document.documentElement.scrollWidth > window.innerWidth;
        }''')
        if overflow_check:
            print("ERROR: Horizontal scrolling detected! Some elements overflow the 375px width.", flush=True)
            page_errors.append("Horizontal overflow detected on mobile width")
            overflowing_elements = page.evaluate('''() => {
                const elms = document.querySelectorAll('*');
                let o = [];
                for(let el of elms) {
                    if (el.getBoundingClientRect().right > window.innerWidth) o.push(el.tagName + (el.id ? '#'+el.id : '') + (el.className ? '.'+el.className.split(' ').join('.') : ''));
                }
                return o.slice(0, 10);
            }''')
            print(f"Overflowing elements: {overflowing_elements}")
        else:
            print("Layout fits within mobile viewport (no horizontal scroll).")
            
        print("Page loaded successfully on mobile 375x812 width.")
    except Exception as e:
        print(f"Error loading page: {e}")

    browser.close()

if page_errors or any(level in log.get('type', '') for level in ["error"] for log in console_logs if "GPU stall" not in log.get('text', '')):
    print("Found issues during testing!")
    import sys
    sys.exit(1)
print("No structural or JS errors found during the page load.")
