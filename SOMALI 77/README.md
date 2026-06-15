# 👑 POWER BOT - Comprehensive Discord Bot

A full-featured Discord bot built with Discord.js v14, featuring moderation, tickets, voice systems, logging, and a web dashboard for server management.

## Features

### 🛡️ Moderation System
- **Ban Member** - Permanently ban members from the server
- **Unban Member** - Restore banned members
- **Kick Member** - Remove members from the server
- **Timeout Member** - Temporarily mute members (up to 28 days)
- **Warn Member** - Issue warnings to members (tracked in database)
- **Jail Member** - Restrict member to jail role
- **Unjail Member** - Release jailed members

### 👋 Welcome & Goodbye
- Custom welcome messages with embeds
- Custom goodbye messages
- Auto role assignment on join
- Welcome images/banners
- Customizable messages per server

### 📜 Logging System
- **Message Delete Logs** - Track deleted messages
- **Message Edit Logs** - Track edited messages
- **Member Join Logs** - Track new members
- **Member Leave Logs** - Track members leaving
- **Voice Logs** - Track voice channel activity
- **Role Logs** - Track role changes
- **Channel Logs** - Track channel modifications
- **Ban/Kick Logs** - Track moderation actions

### 🎫 Ticket System
- Create support tickets
- Close tickets
- Generate transcripts
- Ticket categories (support, bug, feature, billing)
- Support roles assignment
- Ticket management from dashboard

### 🔒 Jail System
- `/jail` - Jail a member
- `/unjail` - Release a jailed member
- Configurable jail role
- Jail logs and history

### 🎙️ Voice System
- **Join To Create (JTC)** - Auto-create voice channels when users join
- Voice lock functionality
- Voice channel rename
- Voice channel user limit
- Voice logging

### 📢 Announcement System
- Embed announcements
- Auto-publish feature
- Server news functionality
- Multiple color themes

### 🚀 Boost System
- Boost message notifications
- Booster role rewards
- Boost tracking
- Special perks for boosters

### 🔗 Invite System
- Invite tracking
- Fake invite detection
- Invite leaderboard
- Join tracking

### 🌐 Dashboard Website
- Login with Discord OAuth2
- Server management panel
- Settings configuration
- View and manage logs
- Ticket management
- Welcome setup
- Moderation panel

### 🤖 Extra Features
- AFK System
- Suggestion System
- Reaction Roles
- Level System
- Giveaway System
- Verification System
- Auto Mod
- Anti-Spam
- Anti-Raid

## Tech Stack

- **Bot**: Discord.js v14
- **Runtime**: Node.js
- **Database**: MongoDB
- **Dashboard**: Express.js
- **Authentication**: Discord OAuth2
- **Language**: JavaScript (ES Modules)

## Project Structure

```
POWER-BOT/
├── src/
│   ├── commands/
│   │   ├── moderation/
│   │   │   ├── ban.js
│   │   │   ├── unban.js
│   │   │   ├── kick.js
│   │   │   ├── timeout.js
│   │   │   ├── warn.js
│   │   │   ├── jail.js
│   │   │   └── unjail.js
│   │   ├── tickets/
│   │   ├── utility/
│   │   │   └── ping.js
│   │   └── admin/
│   │       ├── announcement.js
│   │       └── setup.js
│   ├── events/
│   │   ├── ready.js
│   │   ├── interactionCreate.js
│   │   ├── guildMemberAdd.js
│   │   ├── guildMemberRemove.js
│   │   ├── messageDelete.js
│   │   └── messageUpdate.js
│   ├── systems/
│   ├── database/
│   │   ├── models/
│   │   │   ├── Guild.js
│   │   │   ├── User.js
│   │   │   ├── Ticket.js
│   │   │   ├── Warning.js
│   │   │   └── Invite.js
│   │   └── connection.js
│   ├── handlers/
│   │   ├── commandHandler.js
│   │   ├── eventHandler.js
│   │   └── buttonHandler.js
│   └── index.js
├── dashboard/
│   ├── server.js
│   ├── views/
│   │   ├── index.ejs
│   │   ├── dashboard.ejs
│   │   ├── settings.ejs
│   │   ├── logs.ejs
│   │   ├── tickets.ejs
│   │   └── login.ejs
│   ├── public/
│   │   ├── css/
│   │   │   ├── style.css
│   │   │   └── dashboard.css
│   │   └── js/
│   │       ├── dashboard.js
│   │       ├── settings.js
│   │       ├── logs.js
│   │       └── tickets.js
│   └── api/
├── config/
│   ├── bot.js
│   └── emojis.js
├── package.json
├── .env.example
└── README.md
```

## Installation

### Prerequisites
- Node.js v18 or higher
- MongoDB account
- Discord bot token
- Discord application credentials

### Setup Steps

1. **Clone/Create the project**
   ```bash
   cd SOMALI\ 77
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` with your credentials:**
   ```
   DISCORD_TOKEN=your_bot_token
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/power-bot
   DISCORD_CLIENT_ID=your_client_id
   DISCORD_CLIENT_SECRET=your_client_secret
   OWNER_ID=your_discord_id
   ```

5. **Start the bot**
   ```bash
   npm start
   ```

6. **Start the dashboard (in another terminal)**
   ```bash
   npm run dashboard
   ```

## Configuration

### Bot Settings
Edit `config/bot.js` to configure:
- Bot colors (Primary, Accent, Secondary, Success, Error)
- Prefix
- Moderation settings
- Cooldown times

### Database Models
Configure database models in `src/database/models/`:
- Guild settings
- User data
- Tickets
- Warnings
- Invites

## Usage

### Commands

#### Moderation
- `/ban <member> [reason]` - Ban a member
- `/unban <member> [reason]` - Unban a member
- `/kick <member> [reason]` - Kick a member
- `/timeout <member> <duration> [reason]` - Timeout a member
- `/warn <member> <reason>` - Warn a member
- `/jail <member> [reason]` - Jail a member
- `/unjail <member>` - Unjail a member

#### Admin
- `/setup welcome <channel> [message]` - Set up welcome channel
- `/setup logs <channel>` - Set up logging channel
- `/setup tickets <channel>` - Set up ticket channel
- `/setup jail <role>` - Set up jail role
- `/announcement <channel> <title> <description>` - Send announcement

#### Utility
- `/ping` - Check bot latency

## Dashboard

Access the dashboard at `http://localhost:3000` after starting the bot.

### Dashboard Features
- **Overview** - Server statistics and activity
- **Settings** - Configure bot settings
- **Logs** - View server logs (moderation, member, message, voice)
- **Tickets** - Manage support tickets

## Database Schema

### Guild Model
- Guild ID and name
- Channel configurations (welcome, goodbye, logs, tickets, jail)
- Role configurations (auto-role, jail role, mute role)
- Settings (language, timezone)

### User Model
- User ID and guild ID
- Moderation data (warnings, muted, jailed)
- Level and XP
- Invite count and fake invites
- Stats (message count, voice minutes)

### Ticket Model
- Ticket ID and channel
- Creator information
- Status (open, closed, on-hold)
- Priority level
- Assignment and transcripts

### Warning Model
- Warning ID
- User and moderator info
- Reason and severity
- Expiration date

## Color Scheme Options

- **Black + Gold** 👑 (Default)
- **Black + Purple** ⚡
- **Dark Red + Black** 🔥

Configured in `.env`:
```
PRIMARY_COLOR=0x1a1a1a
ACCENT_COLOR=0xFFD700
SECONDARY_COLOR=0x9B59B6
```

## API Endpoints (Dashboard)

- `GET /api/user` - Get current user info
- `GET /api/servers` - Get user's servers
- `GET /api/logs` - Get server logs
- `GET /api/tickets` - Get tickets
- `POST /api/settings/*` - Update settings

## Troubleshooting

### Bot not starting
- Check if MongoDB connection string is correct
- Verify Discord token is valid
- Ensure Node.js version is v18+

### Commands not working
- Bot must have permissions to execute commands
- Check if command handlers are loaded
- Verify slash commands are registered

### Dashboard not loading
- Check if dashboard server is running
- Verify port 3000 is not in use
- Check browser console for errors

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

## Support

For support, create an issue or contact the bot developer.

---

**POWER BOT** - Building better Discord communities! 👑
