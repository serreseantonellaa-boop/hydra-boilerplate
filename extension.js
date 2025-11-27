const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // Registramos el comando definido en package.json:
  // "hydra-boilerplate.createHydraProject"
  let disposable = vscode.commands.registerCommand(
    'hydra-boilerplate.createHydraProject',
    async () => {
      // Carpeta del workspace abierta en VS Code
      const folders = vscode.workspace.workspaceFolders;
      if (!folders || folders.length === 0) {
        vscode.window.showErrorMessage(
          'Abrí primero una carpeta donde crear el proyecto Hydra.'
        );
        return;
      }

      const targetPath = folders[0].uri.fsPath;      // carpeta destino
      const extensionPath = context.extensionPath;   // carpeta de la extensión
      const templatePath = path.join(extensionPath, 'templates', 'hydra');

      try {
        // Copiamos todo templates/hydra → carpeta del proyecto
        fs.cpSync(templatePath, targetPath, {
          recursive: true,
          errorOnExist: false
        });

        vscode.window.showInformationMessage(
          'Proyecto Hydra creado en: ' + targetPath
        );
      } catch (err) {
        console.error(err);
        vscode.window.showErrorMessage('No se pudo copiar la plantilla Hydra.');
      }
    }
  );

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
