import { readdirSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class EventHandler {
  constructor(client) {
    this.client = client;
  }

  async load(path) {
    const eventsPath = resolve(__dirname, '..', path);

    try {
      const files = readdirSync(eventsPath);

      for (const file of files) {
        if (!file.endsWith('.js')) continue;

        const filePath = join(eventsPath, file);

        try {
          const event = await import(`file://${filePath}`);
          const evt = event.default || event;

          if (evt.name && evt.execute) {
            if (evt.once) {
              this.client.once(evt.name, (...args) => evt.execute(...args, this.client));
            } else {
              this.client.on(evt.name, (...args) => evt.execute(...args, this.client));
            }
            console.log(`✓ Loaded event: ${evt.name}`);
          }
        } catch (error) {
          console.error(`✗ Error loading event from ${file}:`, error.message);
        }
      }

      console.log('✓ Events loaded');
    } catch (error) {
      console.error('✗ Error loading events:', error.message);
    }
  }
}
