import { readdirSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class CommandHandler {
  constructor(client) {
    this.client = client;
  }

  async load(path) {
    const commandsPath = resolve(__dirname, '..', path);
    
    const loadCommands = async (dir) => {
      const files = readdirSync(dir);

      for (const file of files) {
        const filePath = join(dir, file);
        const stat = readdirSync(filePath);

        if (file.endsWith('.js')) {
          try {
            const command = await import(`file://${filePath}`);
            const cmd = command.default || command;
            
            if (cmd.name && cmd.execute) {
              this.client.commands.set(cmd.name, cmd);
              
              if (cmd.aliases) {
                cmd.aliases.forEach(alias => {
                  this.client.aliases.set(alias, cmd.name);
                });
              }
              
              console.log(`✓ Loaded command: ${cmd.name}`);
            }
          } catch (error) {
            console.error(`✗ Error loading command from ${file}:`, error.message);
          }
        }
      }
    };

    try {
      await loadCommands(commandsPath);
      console.log('✓ Commands loaded');
    } catch (error) {
      console.error('✗ Error loading commands:', error.message);
    }
  }
}
