# Development Guide

## Quick Start

### 1. Initial Setup
```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your credentials
```

### 2. Start the Bot
```bash
npm start
```

### 3. Start the Dashboard (separate terminal)
```bash
npm run dashboard
```

## Development Workflow

### Adding a New Command

1. Create a new file in `src/commands/<category>/`
2. Follow the command template:

```javascript
import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('command-name')
    .setDescription('Command description'),

  async execute(interaction) {
    // Your command logic here
  },
};
```

### Adding a New Event

1. Create a new file in `src/events/`
2. Follow the event template:

```javascript
export default {
  name: 'eventName',
  once: false,
  async execute(arg1, arg2, client) {
    // Your event logic here
  },
};
```

### Adding a Database Model

1. Create a new schema in `src/database/models/`
2. Export the Mongoose model
3. Use in commands/events as needed

## Project Structure Explanation

### Commands
- **moderation/**: Ban, kick, warn, jail, etc.
- **tickets/**: Ticket management
- **utility/**: General utility commands (ping, help)
- **admin/**: Setup and configuration commands

### Events
- **ready**: Bot login and status
- **interactionCreate**: Command and button handling
- **guildMemberAdd/Remove**: Welcome/goodbye
- **messageDelete/Update**: Logging
- **Custom events**: Voice, reactions, etc.

### Systems
- **invites/**: Invite tracking system
- **voice/**: Voice channel management
- **welcome/**: Welcome message system
- **logs/**: Logging system
- **moderation/**: Auto-moderation rules

### Database
- **Models**: MongoDB schemas
- **connection.js**: Database connection setup

### Dashboard
- **views/**: EJS templates
- **public/**: CSS and JavaScript
- **api/**: API routes

## Configuration

### Colors
Edit `config/bot.js` to change bot colors:
```javascript
colors: {
  primary: 0x1a1a1a,      // Black
  accent: 0xFFD700,        // Gold
  secondary: 0x9B59B6,     // Purple
  success: 0x2ECC71,       // Green
  error: 0xE74C3C,         // Red
}
```

### Emojis
Edit `config/emojis.js` to customize emojis used throughout the bot

### Bot Settings
Edit `config/bot.js` for:
- Prefix
- Owner ID
- Timeouts
- Moderation settings

## Database Operations

### Create
```javascript
import { User } from '../database/models/User.js';

await User.create({
  userId: '123456789',
  guildId: '987654321',
  username: 'User#0001',
});
```

### Read
```javascript
const user = await User.findOne({ userId: '123456789', guildId: '987654321' });
```

### Update
```javascript
await User.findOneAndUpdate(
  { userId: '123456789', guildId: '987654321' },
  { warnings: 3 },
  { upsert: true, new: true }
);
```

### Delete
```javascript
await User.deleteOne({ userId: '123456789' });
```

## API Routes

### Dashboard API

Add new routes in `dashboard/server.js`:

```javascript
app.get('/api/endpoint', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  
  // Your logic here
  res.json(data);
});

app.post('/api/endpoint', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  
  // Your logic here
  res.json({ success: true });
});
```

## Error Handling

### In Commands
```javascript
try {
  // Command logic
} catch (error) {
  return interaction.reply({
    embeds: [{
      color: botConfig.colors.error,
      description: `${emojis.error} Error: ${error.message}`,
    }],
    ephemeral: true,
  });
}
```

### In Events
```javascript
try {
  // Event logic
} catch (error) {
  console.error(`✗ Error in event:`, error.message);
}
```

## Testing

### Test Commands
```
/ping - Check bot latency
/help - View all commands
```

### Test Database
- Create a test guild
- Use commands to create/update data
- Check MongoDB to verify

### Test Dashboard
- Login at http://localhost:3000
- Check user data loads correctly
- Test form submissions

## Debugging

### Enable Debug Logging
Add to `src/index.js`:
```javascript
if (process.env.NODE_ENV === 'development') {
  client.on('debug', console.log);
}
```

### Check Logs
```bash
# View bot logs
tail -f logs/bot.log

# View dashboard logs
tail -f logs/dashboard.log
```

### MongoDB Debugging
Use MongoDB Atlas dashboard or CLI:
```bash
mongosh "mongodb+srv://<connection-string>"
```

## Performance Tips

1. **Use caching** for frequently accessed data
2. **Defer interactions** for long-running operations
3. **Use batch operations** for multiple database queries
4. **Optimize database indices** for common queries
5. **Monitor memory usage** with large guilds

## Deployment

### Prepare for Production
1. Set `NODE_ENV=production` in `.env`
2. Use environment variables for all secrets
3. Set up proper error logging
4. Configure database backups
5. Use process manager (PM2, systemd)

### Deploy to Server
```bash
# Install dependencies
npm install --production

# Start bot
npm start

# Start dashboard
npm run dashboard
```

### Use PM2
```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start src/index.js --name "power-bot"
pm2 start dashboard/server.js --name "power-dashboard"

# Save PM2 config
pm2 save

# Restart on server reboot
pm2 startup
```

## Troubleshooting

### Bot not responding
1. Check if token is valid
2. Verify bot permissions
3. Check for errors in logs
4. Restart bot

### Commands not showing
1. Check if commands are in correct folder
2. Verify command syntax
3. Restart bot
4. Check Discord client for cache (try private window)

### Database errors
1. Verify MongoDB connection string
2. Check database credentials
3. Ensure MongoDB is running
4. Check network connectivity

### Dashboard not loading
1. Check if dashboard server is running
2. Verify port 3000 is available
3. Check browser console for errors
4. Clear browser cache

## Contributing

When adding new features:
1. Follow existing code style
2. Add comments for complex logic
3. Update README.md if needed
4. Test thoroughly before committing
5. Handle errors gracefully

## Resources

- [Discord.js Documentation](https://discord.js.org)
- [Discord API Documentation](https://discord.com/developers/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Documentation](https://expressjs.com)

---

Happy coding! 👑
