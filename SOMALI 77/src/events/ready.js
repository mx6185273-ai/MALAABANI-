import { ActivityType } from 'discord.js';
import colors from 'colors';

export default {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(colors.green(`\n✓ Bot logged in as ${client.user.tag}`));
    console.log(colors.green(`✓ Serving ${client.guilds.cache.size} guilds`));
    console.log(colors.green(`✓ With ${client.users.cache.size} users\n`));

    // Set bot status
    client.user.setPresence({
      activities: [{
        name: '/help | POWER BOT',
        type: ActivityType.Listening,
      }],
      status: 'online',
    });

    // Update status every 30 seconds
    setInterval(() => {
      const activities = [
        { name: '/help | POWER BOT', type: ActivityType.Listening },
        { name: `${client.guilds.cache.size} guilds`, type: ActivityType.Watching },
        { name: `${client.users.cache.size} users`, type: ActivityType.Watching },
      ];

      const activity = activities[Math.floor(Math.random() * activities.length)];
      client.user.setActivity(activity);
    }, 30000);
  },
};
