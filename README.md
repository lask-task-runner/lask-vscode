# Lask for VS Code

[Lask](https://github.com/lask-task-runner/lask) language support for Visual Studio Code — edit `.lask` task definitions with live type checking, hover info, and semantic highlighting powered by the Lask language server.

## Features

- **Diagnostics**: syntax, name resolution, and type errors are reported as you type and on save.
- **Hover**: hover over a name to see its inferred type and documentation.
- **Semantic highlighting**: token colors are provided by the language server, on top of a TextMate grammar that colors a file before the server answers.
- **Comments and brackets**: `Toggle Line Comment` (`//`) and `Toggle Block Comment` (`/* */`) work, brackets and quotes close automatically, and brackets inside comments and strings are not colorized or matched.
- **Formatting**: `Format Document` formats a `.lask` file with the same rules as `lask fmt` (Lask 0.11.0 or later). Set `editor.formatOnSave` to format on every save.
- **Restart Language Server**: run `Lask: Restart Language Server` from the Command Palette if the server gets into a bad state (e.g. after changing the `lask` executable).

## Requirements

This extension talks to the `lask` command-line tool via `lask lsp serve` (`lask serve` with a Lask that predates it); it does not bundle Lask itself. Install the CLI first — see [Installation](https://lask-task-runner.github.io/guide/installation) (Homebrew, a release archive, or building from source) — and make sure `lask` is on your `PATH`, or point the extension at it explicitly (see Settings below).

## Getting Started

1. Install this extension and the `lask` CLI (see Requirements).
2. Open a folder containing a `main.lask` file, or open any `.lask` file directly.
3. Start editing — diagnostics and hover information appear automatically.

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `lask.executablePath` | Path to the `lask` executable. Leave empty to use `lask` from your `PATH`. The language server restarts when it changes. | `""` |
| `lask.inlayHints` | Show, as an inlay hint, the environment a command expression runs in when it is not written. Read by the language server (Lask 0.23.0 or later). | `true` |

`vscode-lask.executablePath`, the former name of `lask.executablePath`, is still read when the new setting is empty.

## Commands

| Command | Description |
| --- | --- |
| `Lask: Restart Language Server` | Restarts the Lask language server for the current workspace. |

## Development

Build a distributable VS Code package (`.vsix`):

```bash
npm ci
npm run vscode:package
```

Generated package: `lask-<version>.vsix`
