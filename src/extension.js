import { execFile } from "child_process";
import { commands, window } from "vscode";
import { LanguageClient } from "vscode-languageclient/node";

let client; // : LanguageClient | undefined;

async function startLanguageClient(context) {
	try {
		const command = "lask";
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
		};
		client = new LanguageClient("Lask Language Server", serverOptions, clientOptions);
		await client.start();
	} catch (e) {
		window.showErrorMessage("Failed to start Lask Language Server.");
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

async function restartLanguageClient() {
	try {
		if (client === undefined) {
			throw new Error();
		}
		await client.restart();
	} catch (e) {
		window.showErrorMessage("Failed to restart Lask Language Server.");
		window.showErrorMessage(`${e}`);
	}
}

export async function activate(context) {
	context.subscriptions.push(
		commands.registerCommand("lask.restartLanguageServer", () => restartLanguageClient())
	);
	await startLanguageClient(context);
}

export function deactivate() {
	if (client) {
		return client.stop();
	}
}
