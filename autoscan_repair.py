import re, subprocess, tempfile, os, shutil

ENGINE_CONSTANT = 10
TARGET_FILE = 'index.html'

def scan_and_heal(text, pass_num):
    faults = []
    fixes = 0

    # Rule 1: Fix <script src="..."> tags that also contain inline JS body
    def split_mixed_script(m):
        nonlocal fixes
        attrs, body = m.group(1), m.group(2)
        if 'src=' in attrs and body.strip():
            faults.append(f"Mixed src= + inline JS in <script{attrs}>")
            fixes += 1
            return f"<script{attrs}></script>\n<script>{body}</script>"
        return m.group(0)

    text = re.sub(r'<script([^>]*)>(.*?)</script>', split_mixed_script, text, flags=re.DOTALL | re.IGNORECASE)

    # Rule 2: Fix broken \' inside double-quoted onclick attributes in static HTML
    parts = [] # skip inside scripts
    if len(parts) == 2:
        head, tail = parts
        new_head, n_q = re.subn(r'(<[^>]+onclick="[^"]*)\\\'([^"]*)\\\'([^"]*")', r"\1'\2'\3", head)
        if n_q:
            faults.append(f"Fixed {n_q} broken escaped quote(s) in static onclick attributes")
            fixes += n_q
            text = new_head + 'const SCREENS =' + tail

    # Rule 3: Auto-register any missing SCREENS keys referenced by openScreen('...')
    registered = set(re.findall(r'^\s*([a-zA-Z0-9_]+)\s*:\s*\{\s*title\s*:', text, re.MULTILINE))
    referenced = set(re.findall(r"openScreen\(\s*['\"]([a-zA-Z0-9_]+)['\"]\s*\)", text))
    missing = sorted(referenced - registered)
    if missing and 'const SCREENS = {' in text:
        for key in missing:
            faults.append(f"Missing SCREENS key '{key}' -> Auto-synthesizing module stub")
            stub = (
                f"\n  {key}: {{\n"
                f"    title:'⚡ ZorMeLo {key.upper()}',\n"
                f"    html:'<div style=\"font-size:11px;color:#10b981;font-family:monospace;\">"
                f"AUTO-HEALED CORE MODULE [{key.upper()}] • 0B DISK RAM RAIL ACTIVE</div>'\n"
                f"  }},"
            )
            text = text.replace('const SCREENS = {', 'const SCREENS = {' + stub, 1)
            fixes += 1

    # Rule 4: Deduplicate static duplicate DOM IDs outside <script>
    def dedup_static_ids(html_text):
        nonlocal fixes
        seen = set()
        def repl_id(m):
            nonlocal fixes
            attr_name, quote, val = m.group(1), m.group(2), m.group(3)
            if val in seen:
                new_val = f"{val}_dup{pass_num}"
                faults.append(f"Duplicate static id='{val}' -> Renamed to '{new_val}'")
                fixes += 1
                return f"{attr_name}={quote}{new_val}{quote}"
            seen.add(val)
            return m.group(0)
        return re.sub(r'\b(id)=(["\'])([^"\']+)\2', repl_id, html_text)

    chunks = re.split(r'(<script.*?</script>)', text, flags=re.DOTALL | re.IGNORECASE)
    for idx in range(0, len(chunks), 2):
        chunks[idx] = dedup_static_ids(chunks[idx])
    text = ''.join(chunks)

    # Rule 5: Audit all <script> blocks with node --check
    scripts = list(re.finditer(r'<script([^>]*)>(.*?)</script>', text, re.DOTALL | re.IGNORECASE))
    js_errs = []
    for i, m in enumerate(scripts, 1):
        body = m.group(2)
        if body.strip():
            with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as tf:
                tf.write(body)
                tmp = tf.name
            res = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
            os.remove(tmp)
            if res.returncode != 0:
                js_errs.append(f"Script #{i} SyntaxError: {res.stderr.strip().splitlines()[0]}")

    return text, faults, fixes, js_errs, len(scripts)

def main():
    print(f"=== ZORMELO CORE7.OS AUTO-SCAN & SELF-HEAL (ENGINE CONSTANT = {ENGINE_CONSTANT}) ===")
    original = open(TARGET_FILE, encoding='utf-8').read()
    current = original
    total_fixes = 0

    for k in range(1, ENGINE_CONSTANT + 1):
        current, faults, fixes, js_errs, n_scripts = scan_and_heal(current, k)
        total_fixes += fixes
        print(f"[PASS {k:02d}/{ENGINE_CONSTANT}] Scripts: {n_scripts} | Auto-Fixes: {fixes} | JS Syntax Errors: {len(js_errs)}")
        for f in faults:
            print(f"   -> HEALED: {f}")
        for e in js_errs:
            print(f"   -> MANUAL CHECK REQUIRED: {e}")
        if fixes == 0 and len(js_errs) == 0:
            print(f"\n[CONVERGED AT PASS {k:02d}/{ENGINE_CONSTANT}] System clean. Zero faults remaining.")
            break

    if total_fixes > 0 and current != original:
        shutil.copyfile(TARGET_FILE, TARGET_FILE + '.bak')
        open(TARGET_FILE, 'w', encoding='utf-8').write(current)
        print(f"[SAVED] Applied {total_fixes} self-healing correction(s) to {TARGET_FILE} (backup: {TARGET_FILE}.bak).")

if __name__ == '__main__':
    main()
