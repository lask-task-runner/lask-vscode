import { execFile } from "child_process";
import { commands, window, workspace } from "vscode";
import { LanguageClient } from "vscode-languageclient/node";

let client; // : LanguageClient | undefined;

// The `lask` executable: `lask.executablePath`, or the setting's former
// name, `vscode-lask.executablePath`, or else `lask` from the PATH.
function executable() {
	const current = workspace.getConfiguration("lask").get("executablePath");
	const former = workspace.getConfiguration("vscode-lask").get("executablePath");
	return current || former || "lask";
}

async function startLanguageClient() {
	const command = executable();
	try {
		const serverOptions = {
			command,
			args: await serverArgs(command),
		};
		const clientOptions = {
			documentSelector: [
				{
					scheme: "file",
					language: "lask",
				},
			],
			// The server reads its settings under `lask` (inlayHints, ...);
			// this sends them again whenever they change.
			synchronize: {
				configurationSection: "lask",
			},
		};
		client = new LanguageClient("Lask Language Server", serverOptions, clientOptions);
		await client.start();
	} catch (e) {
		client = undefined;
		window.showErrorMessage(
			`Failed to start the Lask language server with '${command}'. Install lask, or set lask.executablePath.`
		);
		window.showErrorMessage(`${e}`);
	}
}

// The language server is `lask lsp serve`; a lask older than that
// names it `lask serve`, which a newer one still answers to.
function serverArgs(command) {
	return new Promise((resolve) => {
		execFile(command, ["lsp", "serve", "--help"], (error) => {
			resolve(error ? ["serve"] : ["lsp", "serve"]);
		});
	});
}

// A restart starts the server anew, so that it is the executable the
// settings name now.
async function restartLanguageClient() {
	try {
		if (client !== undefined) {
			await client.stop();
			client = undefined;
		}
	} catch (e) {
		window.showErrorMessage("Failed to stop the Lask language server.");
		window.showErrorMessage(`${e}`);
	}
	await startLanguageClient();
}

export async function activate(context) {
	context.subscriptions.push(
		commands.registerCommand("lask.restartLanguageServer", () => restartLanguageClient()),
		workspace.onDidChangeConfiguration((event) => {
			if (
				event.affectsConfiguration("lask.executablePath") ||
				event.affectsConfiguration("vscode-lask.executablePath")
			) {
				restartLanguageClient();
			}
		})
	);
	await startLanguageClient();
}

export function deactivate() {
	if (client) {
		return client.stop();
	}
}
