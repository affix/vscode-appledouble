const vscode = require("vscode");

const ALL_TARGETS = ["files.exclude", "search.exclude", "files.watcherExclude"];

async function sync(enabled) {
  const own = vscode.workspace.getConfiguration("appledouble");
  const patterns = own.get("patterns", []);
  const targets = own.get("alsoExcludeFrom", []);
  const prev = vscode.workspace.getConfiguration();

  for (const key of ALL_TARGETS) {
    const current = { ...(prev.inspect(key)?.globalValue ?? {}) };
    let changed = false;
    for (const p of patterns) {
      if (enabled && targets.includes(key)) {
        if (current[p] !== true) {
          current[p] = true;
          changed = true;
        }
      } else if (p in current) {
        delete current[p];
        changed = true;
      }
    }
    if (changed) {
      await prev.update(key, current, vscode.ConfigurationTarget.Global);
    }
  }
}

async function setEnabled(enabled) {
  await vscode.workspace
    .getConfiguration("appledouble")
    .update("enabled", enabled, vscode.ConfigurationTarget.Global);
  await sync(enabled);
}

function activate(context) {
  const enabled = () =>
    vscode.workspace.getConfiguration("appledouble").get("enabled", true);

  sync(enabled());

  context.subscriptions.push(
    vscode.commands.registerCommand("appledouble.toggle", () => setEnabled(!enabled())),
    vscode.commands.registerCommand("appledouble.hide", () => setEnabled(true)),
    vscode.commands.registerCommand("appledouble.show", () => setEnabled(false)),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration("appledouble")) sync(enabled());
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
