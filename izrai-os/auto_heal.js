const fs = require('fs');
const { execSync } = require('child_process');

const ENGINE_CONSTANT = 10;
const FILE = 'index.html';
if (!fs.existsSync(FILE)) process.exit(0);

console.log(`=== ZORMELO CORE7.OS AUTO-SCAN & SELF-HEAL (ENGINE CONSTANT = ${ENGINE_CONSTANT}) ===`);

for (let cycle = 1; cycle <= ENGINE_CONSTANT; cycle++) {
  let raw = fs.readFileSync(FILE, 'utf8');
  let fixes = [];

  // 1. AUTO-FIX: Multiple <!DOCTYPE html> copies
  const doctypeMatches = [...raw.matchAll(/<!doctype html>/gi)];
  if (doctypeMatches.length > 1) {
    const lastIdx = doctypeMatches[doctypeMatches.length - 1].index;
    raw = raw.slice(lastIdx);
    fixes.push(`Removed ${doctypeMatches.length - 1} duplicate HTML document copy(ies)`);
  }

  // 2. AUTO-FIX: Stray tags/code after closing </html>
  const closeHtmlIdx = raw.toLowerCase().lastIndexOf('</html>');
  if (closeHtmlIdx !== -1) {
    const afterHtml = raw.slice(closeHtmlIdx + 7).trim();
    if (afterHtml.length > 0) {
      raw = raw.slice(0, closeHtmlIdx + 7) + '\n';
      fixes.push(`Stripped ${afterHtml.length} chars of trailing garbage after </html>`);
    }
  }

  // 3. AUTO-FIX: True top-level (zero-indent) duplicate const/let declarations
  const seenGlobals = new Set();
  raw = raw.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (full, openTag, code, closeTag) => {
    if (/src\s*=/i.test(openTag)) return full;
    const fixedCode = code.replace(/^(const|let)\s+([a-zA-Z_$][\w$]*)\s*=/gm, (line, kind, name) => {
      if (seenGlobals.has(name)) {
        fixes.push(`Converted duplicate global '${kind} ${name}' to safe reassignment`);
        return `window.${name} =`;
      }
      seenGlobals.add(name);
      return line;
    });
    return openTag + fixedCode + closeTag;
  });

  if (fixes.length > 0) {
    fs.writeFileSync(FILE + '.tmp', raw, 'utf8');
    fs.renameSync(FILE + '.tmp', FILE);
    console.log(`[Cycle ${cycle}/${ENGINE_CONSTANT}] Auto-Healed:`);
    fixes.forEach(f => console.log('  ✔ ' + f));
    continue; // Re-scan on next cycle to verify convergence
  }

  // 4. EXACT LOCATION SCANNER: Validate JS syntax across all inline <script> blocks
  const lines = raw.split('\n');
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let blockNum = 0;

  while ((match = scriptRegex.exec(raw)) !== null) {
    blockNum++;
    const fullTag = match[0];
    if (/^<script\b[^>]*src\s*=/i.test(fullTag)) continue;

    const code = match[1];
    const startLine = raw.slice(0, match.index).split('\n').length;
    const tmpJs = `.tmp_scan_${blockNum}.js`;

    fs.writeFileSync(tmpJs, code, 'utf8');
    try {
      execSync(`node --check ${tmpJs}`, { stdio: 'pipe' });
    } catch (err) {
      const stderr = err.stderr ? err.stderr.toString() : err.message;
      const lineMatch = stderr.match(new RegExp(`${tmpJs}:(\\d+)`));
      const exactLine = lineMatch ? startLine + parseInt(lineMatch[1], 10) - 1 : startLine;

      console.error(`\n[Cycle ${cycle}/${ENGINE_CONSTANT} - FAULT DETECTED] JavaScript SyntaxError at ${FILE} line ~${exactLine}:`);
      console.error(stderr.replace(new RegExp(tmpJs, 'g'), `${FILE} (script #${blockNum})`));
      fs.unlinkSync(tmpJs);
      process.exit(1);
    }
    fs.unlinkSync(tmpJs);
  }

  console.log(`[Cycle ${cycle}/${ENGINE_CONSTANT} - CONVERGED] ${FILE} (${lines.length} lines, ${blockNum} scripts verified)`);
  process.exit(0);
}
