# AppleDouble Hide

A VS Code extension that hides AppleDouble (`._*`) and `.smbdelete*` files from the explorer and search. These files are created by macOS on non-native filesystems (SMB shares, FAT/exFAT drives, NAS mounts) and clutter the workspace.

The extension merges a set of glob patterns into your **user** `files.exclude`, `search.exclude`, and optionally `files.watcherExclude` settings, keeping them in sync as configuration changes.

## Installation

Install the packaged `.vsix` directly:

```bash
code --install-extension appledouble-hide-0.1.0.vsix
```

Or from the Extensions view: **... → Install from VSIX...**

## Usage

On startup the extension applies the configured patterns to your excludes automatically (when enabled). Three commands are available from the Command Palette:

- **AppleDouble: Toggle Hiding** (`appledouble.toggle`) — flip hiding on/off
- **AppleDouble: Hide Files** (`appledouble.hide`) — force hiding on
- **AppleDouble: Show Files** (`appledouble.show`) — force hiding off

Disabling removes only the patterns this extension added; your other excludes are left untouched.

## Configuration

| Setting | Default | Description |
| --- | --- | --- |
| `appledouble.enabled` | `true` | Hide the configured patterns. Applied to user settings on startup and when changed. |
| `appledouble.patterns` | `["**/._*", "**/.smbdelete*"]` | Glob patterns to hide. |
| `appledouble.alsoExcludeFrom` | `["files.exclude", "search.exclude"]` | Which settings the patterns are merged into. Allowed: `files.exclude`, `search.exclude`, `files.watcherExclude`. |

Add `files.watcherExclude` to `appledouble.alsoExcludeFrom` if the file watcher is also picking up these files (useful on network mounts where they change frequently).

## How it works

Patterns are written to the **global (user)** scope of the target settings. When hiding is enabled, each pattern is set to `true` in the settings listed under `alsoExcludeFrom`. When disabled, those same patterns are deleted, leaving any excludes you set yourself intact.

## License

MIT
