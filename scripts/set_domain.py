import glob, os, re, sys

if len(sys.argv) != 2:
    print("Usage: python3 scripts/set_domain.py example.com")
    sys.exit(1)

domain = sys.argv[1].strip().lower().removeprefix("https://").removeprefix("http://").strip("/")
if not domain or " " in domain or "." not in domain:
    print("Invalid domain:", domain)
    sys.exit(1)

old_base = "https://godwinzormelo35-sys.github.io/izrai-os"
new_base = f"https://{domain}"

open("CNAME", "w", encoding="utf-8").write(domain + "\n")

targets = (["index.html"] if os.path.isfile("index.html") else []) + sorted(glob.glob("screens/*.html"))
targets += [f for f in ("robots.txt", "sitemap.xml", "manifest.webmanifest") if os.path.isfile(f)]

updated = 0
for path in targets:
    txt = open(path, encoding="utf-8").read()
    ntxt = txt.replace(old_base, new_base)
    if path == "manifest.webmanifest":
        ntxt = ntxt.replace('"/izrai-os/', '"/')
    if path == "robots.txt":
        ntxt = ntxt.replace("Disallow: /izrai-os/", "Disallow: /")
    if ntxt != txt:
        open(path, "w", encoding="utf-8").write(ntxt)
        updated += 1

print(f"CNAME written: {domain} | updated files: {updated}")
