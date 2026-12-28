#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail

TOK="${CLOUDFLARE_API_TOKEN:-}"
ACCT="${CLOUDFLARE_ACCOUNT_ID:-}"

if [ -z "$TOK" ]; then
  OAUTH_FILE=$(grep -rl 'oauth_token' "$HOME" "$HOME/.config" 2>/dev/null --exclude-dir=node_modules --exclude-dir=.git | head -n 1 || true)
  if [ -n "$OAUTH_FILE" ]; then
    TOK=$(grep -oE 'oauth_token[[:space:]]*=[[:space:]]*"[^"]+"' "$OAUTH_FILE" | head -n 1 | sed -E 's/.*"([^"]+)"/\1/')
  fi
fi

API_SUB="api"
RAW_SUB="raw"
API_BASE="https://api.cloudflare.com/client/v4"
ORIGIN_URL="https://raw.githubusercontent.com/godwinzormelo35-sys/izrai-os/main/public"

if [ -z "$ACCT" ]; then
  ACCT=$(curl -sS -H "Authorization: Bearer ${TOK}" "${API_BASE}/accounts" | node -e 'const d = JSON.parse(require("fs").readFileSync(0,"utf8")); console.log(d.result?.[0]?.id || "");')
fi

BINDINGS='[{"type":"plain_text","name":"ORIGIN_BASE_URL","text":"'"${ORIGIN_URL}"'"},{"type":"kv_namespace","name":"TELEMETRY_KV","namespace_id":"a97acf66583d84a7dfb92352226fb1e2"}]'
META='{"main_module":"worker.js","compatibility_date":"2026-01-01","bindings":'"${BINDINGS}"'}'

curl -sS -X PUT "${API_BASE}/accounts/${ACCT}/workers/scripts/core7-telemetry-edge" \
  -H "Authorization: Bearer ${TOK}" \
  -F "metadata=${META};type=application/json" \
  -F "worker.js=@${HOME}/zormelo_core7/worker.js;type=application/javascript+module"
echo
curl -sS -X PUT "${API_BASE}/accounts/${ACCT}/workers/scripts/core7-telemetry-edge/schedules" \
  -H "Authorization: Bearer ${TOK}" \
  -H "Content-Type: application/json" \
  -d '[{"cron":"*/2 * * * *"}]'
echo
