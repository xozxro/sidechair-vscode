const vscode = require("vscode")
const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")
const { backtestUrl } = require("./url")

// Windows refuses to hand a browser an address longer than this.
const OPEN_LIMIT = 2000

async function open(url) {
  if (process.platform !== "win32" || url.length <= OPEN_LIMIT || vscode.env.remoteName) return vscode.env.openExternal(vscode.Uri.parse(url, true))
  const page = path.join(os.tmpdir(), "sidechair-backtest.html")
  fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><title>Sidechair</title><script>location.replace(${JSON.stringify(url)})</script>`)
  return vscode.env.openExternal(vscode.Uri.file(page))
}

async function runBacktest() {
  const doc = vscode.window.activeTextEditor?.document
  if (!doc) return vscode.window.showInformationMessage("Open a Pine Script file first.")
  const url = backtestUrl(doc.getText())
  if (!url) return vscode.window.showWarningMessage("This file is empty or over 16 KB, so it can't go in a link.")
  return open(url)
}

function activate(context) {
  const item = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100)
  item.command = "sidechair.runBacktest"
  item.text = "$(play) Run Pine backtest"
  item.tooltip = "Open this script on sidechair.trading and backtest it"
  const show = (editor) => (/\.(pine|pinescript)$/i.test(editor?.document.fileName ?? "") || editor?.document.languageId === "pinescript" ? item.show() : item.hide())
  show(vscode.window.activeTextEditor)
  context.subscriptions.push(item, vscode.window.onDidChangeActiveTextEditor(show), vscode.commands.registerCommand("sidechair.runBacktest", runBacktest))
}

module.exports = { activate }
