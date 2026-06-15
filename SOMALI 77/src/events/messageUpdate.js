import { EmbedBuilder } from 'discord.js';
import { Guild } from '../database/models/Guild.js';
import botConfig from '../../config/bot.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'messageUpdate',
  async execute(oldMessage, newMessage, client) {
    // Ignore bot messages
    if (newMessage.author?.bot) return;

    // Ignore if content hasn't changed
    if (oldMessage.content === newMessage.content) return;

    try {
      const guildData = await Guild.findOne({ guildId: newMessage.guild.id });

      if (!guildData || !guildData.logChannel) return;

      const logChannel = newMessage.guild.channels.cache.get(guildData.logChannel);
      if (!logChannel) return;

      const editEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.warning)
        .setTitle(`${emojis.logs} Message Edited`)
        .addFields(
          { name: 'Author', value: `${newMessage.author} (${newMessage.author.id})`, inline: false },
          { name: 'Channel', value: `${newMessage.channel}`, inline: true },
          { name: 'Before', value: oldMessage.content.substring(0, 1024) || 'No content', inline: false },
          { name: 'After', value: newMessage.content.substring(0, 1024) || 'No content', inline: false }
        )
        .setFooter({ text: `Message ID: ${newMessage.id}` })
        .setTimestamp();

      await logChannel.send({ embeds: [editEmbed] });
    } catch (error) {
      console.error(`✗ Error in messageUpdate event:`, error.message);
    }
  },
};
