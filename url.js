const BASE = "https://sidechair.trading/pine"
const MAX_BYTES = 10 * 1024

/** The editor link carrying a script as base64url; null when the script is empty or past the link's size cap. */
function backtestUrl(source) {
  const bytes = Buffer.from(source, "utf8")
  if (!source.trim() || bytes.length > MAX_BYTES) return null
  return `${BASE}?insert=${bytes.toString("base64url")}&symbol=SPY&tf=1D&ref=vscode`
}

module.exports = { backtestUrl, MAX_BYTES }
