const test = require("node:test")
const assert = require("node:assert")
const { backtestUrl, MAX_BYTES } = require("./url")

test("carries the script as base64url with the channel tag", () => {
  assert.equal(backtestUrl("//@version=6\n"), "https://sidechair.trading/pine?insert=Ly9AdmVyc2lvbj02Cg&symbol=SPY&tf=1D&ref=vscode")
})

test("refuses an empty or oversized script", () => {
  assert.equal(backtestUrl("  \n"), null)
  assert.equal(backtestUrl("a".repeat(MAX_BYTES + 1)), null)
})

test("never builds a link longer than the site accepts", () => {
  assert.equal(backtestUrl("a".repeat(12 * 1024)), null)
  assert.ok(backtestUrl("a".repeat(10 * 1024)).length < 14000)
})
