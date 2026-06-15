import { Client, Collection, GatewayIntentBits, Partials, ActivityType } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import mongoose from 'mongoose';
import { CommandHandler } from './handlers/commandHandler.js';
import { EventHandler } from './handlers/eventHandler.js';
import { ButtonHandler } from './handlers/buttonHandler.js';
import colors from 'colors';

// Load environment variables
dotenv.config();

// Get __filename and __dirname equivalents
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create Discord client
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildBans,
    GatewayIntentBits.GuildEmojisAndStickers,
    GatewayIntentBits.GuildIntegrations,
    GatewayIntentBits.GuildWebhooks,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildMessageTyping,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.DirectMessageReactions,
    GatewayIntentBits.MessageContent,
  ],
  partials: [
    Partials.User,
    Partials.Channel,
    Partials.GuildMember,
    Partials.Message,
    Partials.Reaction,
  ],
});

// Initialize collections
client.commands = new Collection();
client.buttons = new Collection();
client.modals = new Collection();
client.events = new Map();
client.cooldowns = new Collection();
client.aliases = new Collection();

// Store handlers
client.commandHandler = new CommandHandler(client);
client.eventHandler = new EventHandler(client);
client.buttonHandler = new ButtonHandler(client);

// MongoDB Connection
async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(colors.green('✓ MongoDB Connected'));
  } catch (error) {
    console.log(colors.red('✗ MongoDB Connection Error:'), error.message);
    process.exit(1);
  }
}

// Initialize bot
async function initializeBot() {
  try {
    console.log(colors.cyan('\n🚀 Starting POWER BOT...\n'));
    
    // Connect to MongoDB
    await connectDatabase();
    
    // Load handlers
    console.log(colors.blue('📦 Loading handlers...'));
    await client.commandHandler.load('./src/commands');
    await client.eventHandler.load('./src/events');
    
    console.log(colors.green('✓ Handlers loaded successfully'));
    
    // Login to Discord
    await client.login(process.env.DISCORD_TOKEN);
    
  } catch (error) {
    console.log(colors.red('✗ Bot initialization error:'), error.message);
    process.exit(1);
  }
}

// Handle process errors
process.on('unhandledRejection', (reason, promise) => {
  console.log(colors.red('✗ Unhandled Rejection at:'), promise, colors.red('reason:'), reason);
});

process.on('uncaughtException', (error) => {
  console.log(colors.red('✗ Uncaught Exception:'), error);
  process.exit(1);
});

// Start the bot
initializeBot();

export { client, __dirname };
