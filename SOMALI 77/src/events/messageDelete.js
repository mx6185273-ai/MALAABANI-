import { EmbedBuilder } from 'discord.js';
import { Guild } from '../database/models/Guild.js';
import botConfig from '../../config/bot.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'messageDelete',
  async execute(message, client) {
    // Ignore bot messages
    if (message.author?.bot) return;

    try {
      const guildData = await Guild.findOne({ guildId: message.guild.id });

      if (!guildData || !guildData.logChannel) return;

      const logChannel = message.guild.channels.cache.get(guildData.logChannel);
      if (!logChannel) return;

      const deleteEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.error)
        .setTitle(`${emojis.logs} Message Deleted`)
        .addFields(
          { name: 'Author', value: `${message.author} (${message.author.id})`, inline: false },
          { name: 'Channel', value: `${message.channel}`, inline: true },
          { name: 'Message', value: message.content.substring(0, 1024) || 'No content', inline: false }
        )
        .setFooter({ text: `Message ID: ${message.id}` })
        .setTimestamp();

      await logChannel.send({ embeds: [deleteEmbed] });
    } catch (error) {
      console.error(`✗ Error in messageDelete event:`, error.message);
    }
  },
};
