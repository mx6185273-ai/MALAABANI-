import { readdirSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class ButtonHandler {
  constructor(client) {
    this.client = client;
  }

  registerButton(id, callback) {
    this.client.buttons.set(id, callback);
  }

  async load(path) {
    const buttonsPath = resolve(__dirname, '..', path);

    try {
      const files = readdirSync(buttonsPath);

      for (const file of files) {
        if (!file.endsWith('.js')) continue;

        const filePath = join(buttonsPath, file);

        try {
          const button = await import(`file://${filePath}`);
          const btn = button.default || button;

          if (btn.id && btn.execute) {
            this.client.buttons.set(btn.id, btn);
            console.log(`✓ Loaded button: ${btn.id}`);
          }
        } catch (error) {
          console.error(`✗ Error loading button from ${file}:`, error.message);
        }
      }

      console.log('✓ Buttons loaded');
    } catch (error) {
      console.error('✗ Error loading buttons:', error.message);
    }
  }
}
